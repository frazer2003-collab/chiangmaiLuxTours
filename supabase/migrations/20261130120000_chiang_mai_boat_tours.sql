-- Bring back Chiang Mai luxury boat at ฿8,300 and add the local boat at ฿3,300.

INSERT INTO public.tours (id, price_thb) VALUES
  ('chiang-mai-luang-prabang', 8300),
  ('chiang-mai-slowboat-luang-prabang', 3300)
ON CONFLICT (id) DO UPDATE SET price_thb = EXCLUDED.price_thb;

-- Give the local boat the same future dates as the Chiang Mai luxury boat.
INSERT INTO public.tour_dates (tour_id, date, capacity, booked_count)
SELECT
  'chiang-mai-slowboat-luang-prabang',
  d.date,
  d.capacity,
  0
FROM public.tour_dates d
WHERE d.tour_id = 'chiang-mai-luang-prabang'
  AND d.date >= CURRENT_DATE
ON CONFLICT (tour_id, date) DO NOTHING;
