-- Enforce cities.is_active = true in public listing discovery & detail RPCs
CREATE OR REPLACE FUNCTION public.get_listing_detail(p_public_id TEXT)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    result JSON;
BEGIN
    SELECT row_to_json(l_data) INTO result
    FROM (
        SELECT 
            l.id,
            l.public_id,
            l.title,
            l.description,
            l.status,
            l.furnishing,
            l.gender_preference,
            l.occupancy_type,
            l.created_at,
            l.state,
            l.city,
            l.locality,
            l.postal_code,
            l.latitude,
            l.longitude,
            l.formatted_address,
            (
                SELECT row_to_json(t)
                FROM (
                    SELECT name, description
                    FROM public.accommodation_types
                    WHERE id = l.accommodation_type_id
                ) t
            ) as accommodation_type,
            (
                SELECT row_to_json(h)
                FROM (
                    SELECT 
                        p.id,
                        p.full_name,
                        p.avatar_storage_path as avatar_url,
                        p.created_at
                    FROM public.profiles p
                    WHERE p.id = l.host_id
                ) h
            ) as host,
            (
                SELECT row_to_json(pr)
                FROM (
                    SELECT 
                        amount,
                        currency,
                        billing_period,
                        security_deposit,
                        maintenance_fee,
                        maintenance_fee_period,
                        minimum_duration,
                        maximum_duration
                    FROM public.listing_prices
                    WHERE listing_id = l.id
                ) pr
            ) as pricing,
            (
                SELECT row_to_json(av)
                FROM (
                    SELECT 
                        start_date,
                        available_units,
                        status
                    FROM public.listing_availability
                    WHERE listing_id = l.id
                ) av
            ) as availability,
            (
                SELECT COALESCE(json_agg(row_to_json(img)), '[]'::json)
                FROM (
                    SELECT 
                        storage_path as image_url,
                        display_order,
                        is_cover
                    FROM public.listing_images
                    WHERE listing_id = l.id
                    ORDER BY display_order ASC
                ) img
            ) as images,
            (
                SELECT COALESCE(json_agg(row_to_json(am)), '[]'::json)
                FROM (
                    SELECT 
                        a.name,
                        a.icon
                    FROM public.listing_amenities la
                    JOIN public.amenities a ON a.id = la.amenity_id
                    WHERE la.listing_id = l.id
                ) am
            ) as amenities
        FROM public.listings l
        JOIN public.accommodation_types act ON act.id = l.accommodation_type_id
        JOIN public.listing_prices lpr ON lpr.listing_id = l.id
        LEFT JOIN public.cities c ON c.id = l.city_id
        WHERE l.public_id = p_public_id
        AND (
            (l.status = 'published' AND COALESCE(c.is_active, false) = true)
            OR public.is_listing_owner(l.id) 
            OR public.is_admin()
        )
    ) l_data;

    RETURN result;
END;
$$;

CREATE OR REPLACE FUNCTION public.search_listings(
  p_city text DEFAULT NULL::text,
  p_locality text DEFAULT NULL::text,
  p_accommodation_type_id uuid DEFAULT NULL::uuid,
  p_furnishing public.furnishing DEFAULT NULL::public.furnishing,
  p_gender_preference public.gender_preference DEFAULT NULL::public.gender_preference,
  p_occupancy_type public.occupancy_type DEFAULT NULL::public.occupancy_type,
  p_billing_period public.billing_period DEFAULT NULL::public.billing_period,
  p_amenities text[] DEFAULT NULL::text[],
  p_min_price numeric DEFAULT NULL::numeric,
  p_max_price numeric DEFAULT NULL::numeric,
  p_available_from date DEFAULT NULL::date,
  p_sort text DEFAULT 'recommended'::text,
  p_page integer DEFAULT 1,
  p_page_size integer DEFAULT 12,
  p_min_lat double precision DEFAULT NULL::double precision,
  p_max_lat double precision DEFAULT NULL::double precision,
  p_min_lng double precision DEFAULT NULL::double precision,
  p_max_lng double precision DEFAULT NULL::double precision,
  p_center_lat double precision DEFAULT NULL::double precision,
  p_center_lng double precision DEFAULT NULL::double precision
)
 RETURNS TABLE(
   total_count bigint,
   listing_id uuid,
   public_id text,
   title text,
   accommodation_type_name text,
   furnishing public.furnishing,
   gender_preference public.gender_preference,
   occupancy_type public.occupancy_type,
   locality text,
   city text,
   formatted_address text,
   latitude double precision,
   longitude double precision,
   price_amount numeric,
   price_currency text,
   price_billing_period public.billing_period,
   price_minimum_duration integer,
   image_url text
 )
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_offset INTEGER;
BEGIN
  IF p_page < 1 THEN p_page := 1; END IF;
  IF p_page_size < 1 THEN p_page_size := 12; END IF;
  IF p_page_size > 48 THEN p_page_size := 48; END IF;

  v_offset := (p_page - 1) * p_page_size;

  RETURN QUERY
  SELECT
    COUNT(*) OVER() AS total_count,
    l.id AS listing_id,
    l.public_id,
    l.title,
    at.name AS accommodation_type_name,
    l.furnishing,
    l.gender_preference,
    l.occupancy_type,
    l.locality,
    l.city,
    l.formatted_address,
    l.latitude,
    l.longitude,
    lp.amount AS price_amount,
    lp.currency AS price_currency,
    lp.billing_period AS price_billing_period,
    lp.minimum_duration AS price_minimum_duration,
    (
      SELECT li.storage_path
      FROM public.listing_images li
      WHERE li.listing_id = l.id
      ORDER BY li.is_cover DESC, li.display_order ASC
      LIMIT 1
    ) AS image_url
  FROM public.listings l
  JOIN public.accommodation_types at ON at.id = l.accommodation_type_id
  JOIN public.listing_prices lp ON lp.listing_id = l.id
  JOIN public.cities c ON c.id = l.city_id
  WHERE
    l.status = 'published'
    AND c.is_active = true
    AND (p_city IS NULL OR l.city ILIKE p_city)
    AND (p_locality IS NULL OR l.locality ILIKE p_locality)
    AND (p_min_lat IS NULL OR l.latitude >= p_min_lat)
    AND (p_max_lat IS NULL OR l.latitude <= p_max_lat)
    AND (p_min_lng IS NULL OR l.longitude >= p_min_lng)
    AND (p_max_lng IS NULL OR l.longitude <= p_max_lng)
    AND (p_accommodation_type_id IS NULL OR l.accommodation_type_id = p_accommodation_type_id)
    AND (p_furnishing IS NULL OR l.furnishing = p_furnishing)
    AND (p_gender_preference IS NULL OR l.gender_preference = p_gender_preference)
    AND (p_occupancy_type IS NULL OR l.occupancy_type = p_occupancy_type)
    AND (p_billing_period IS NULL OR lp.billing_period = p_billing_period)
    AND (p_min_price IS NULL OR lp.amount >= p_min_price)
    AND (p_max_price IS NULL OR lp.amount <= p_max_price)
    AND (
      p_available_from IS NULL
      OR EXISTS (
        SELECT 1 FROM public.listing_availability la
        WHERE la.listing_id = l.id
          AND la.status = 'available'
          AND la.start_date <= p_available_from
      )
    )
    AND (
      p_amenities IS NULL
      OR array_length(p_amenities, 1) IS NULL
      OR NOT EXISTS (
        SELECT unnest(p_amenities)
        EXCEPT
        SELECT a.name
        FROM public.listing_amenities la2
        JOIN public.amenities a ON a.id = la2.amenity_id
        WHERE la2.listing_id = l.id
      )
    )
  ORDER BY
    CASE WHEN p_sort = 'distance' AND p_center_lat IS NOT NULL AND p_center_lng IS NOT NULL THEN
      6371 * acos(
        LEAST(1.0, GREATEST(-1.0,
          cos(radians(p_center_lat)) * cos(radians(l.latitude)) *
          cos(radians(l.longitude) - radians(p_center_lng)) +
          sin(radians(p_center_lat)) * sin(radians(l.latitude))
        ))
      )
    END ASC NULLS LAST,
    CASE WHEN p_sort = 'price_asc' THEN lp.amount END ASC NULLS LAST,
    CASE WHEN p_sort = 'price_desc' THEN lp.amount END DESC NULLS LAST,
    CASE WHEN p_sort = 'newest' THEN l.created_at END DESC,
    CASE WHEN p_sort = 'recommended' OR (p_sort NOT IN ('price_asc', 'price_desc', 'newest', 'distance')) THEN l.created_at END DESC
  LIMIT p_page_size
  OFFSET v_offset;
END;
$function$;
