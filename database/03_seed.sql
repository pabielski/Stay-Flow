-- Dane przykładowe do developmentu i prezentacji.
-- Konto administratora nie jest tu tworzone: hasło musi zahashować Identity,
-- dlatego administrator jest zakładany przez backend przy starcie aplikacji.

INSERT INTO hotels (name, city, address, phone, email, check_in_time) VALUES
    ('Hotel Pod Lipami',   'Rzeszów', 'ul. Lipowa 1',     '+48 17 123 45 67', 'recepcja@podlipami.pl',  '15:00'),
    ('Hotel Morskie Oko',  'Gdańsk',  'ul. Portowa 5',    '+48 58 765 43 21', 'kontakt@morskieoko.pl',  '14:00'),
    ('Hotel Pod Wawelem',  'Kraków',  'ul. Grodzka 12',   NULL,               'hotel@podwawelem.pl',    '16:00');

INSERT INTO room_types (hotel_id, name, description, max_occupancy, size_m2, price_per_night) VALUES
    ((SELECT id FROM hotels WHERE name = 'Hotel Pod Lipami'),  'Jednoosobowy',         'Pokój z łóżkiem pojedynczym',      1, 14.00, 180.00),
    ((SELECT id FROM hotels WHERE name = 'Hotel Pod Lipami'),  'Dwuosobowy standard',  'Łóżko małżeńskie lub dwa osobne',  2, 18.50, 260.00),
    ((SELECT id FROM hotels WHERE name = 'Hotel Pod Lipami'),  'Apartament rodzinny',  'Dwa pokoje, aneks kuchenny',       5, 42.00, 520.00),
    ((SELECT id FROM hotels WHERE name = 'Hotel Morskie Oko'), 'Dwuosobowy z widokiem na morze', NULL,                     2, 22.00, 390.00),
    ((SELECT id FROM hotels WHERE name = 'Hotel Morskie Oko'), 'Studio',               'Pokój z aneksem kuchennym',        3, 28.00, 450.00),
    ((SELECT id FROM hotels WHERE name = 'Hotel Pod Wawelem'), 'Dwuosobowy standard',  NULL,                               2, 17.00, 310.00);

INSERT INTO identity.roles (name, normalized_name, concurrency_stamp, description, is_system) VALUES
    ('Administrator', 'ADMINISTRATOR', gen_random_uuid()::text, 'Pełny dostęp do systemu', true),
    ('Manager',       'MANAGER',       gen_random_uuid()::text, 'Zarządzanie hotelem i personelem', true),
    ('Recepcja',      'RECEPCJA',      gen_random_uuid()::text, 'Obsługa pobytów i gości', true),
    ('Pokojowa',      'POKOJOWA',      gen_random_uuid()::text, 'Wykonywanie zadań sprzątania', true),
    ('Technik',       'TECHNIK',       gen_random_uuid()::text, 'Obsługa zgłoszeń usterek', true);

INSERT INTO permissions (code, description) VALUES
    ('hotels.view',       'Przeglądanie hoteli'),
    ('hotels.manage',     'Dodawanie, edycja i dezaktywacja hoteli'),
    ('hotels.all',        'Dostęp do wszystkich hoteli'),
    ('room_types.manage', 'Zarządzanie typami pokoi'),
    ('rooms.manage', 'Zarządzanie pokojami'),
    ('guests.manage', 'Zarządzanie gośćmi'),
    ('stays.manage',      'Zarządzanie pobytami'),
    ('users.manage',      'Zarządzanie użytkownikami i rolami'),
    ('housekeeping.work',   'Wykonywanie zadań sprzątania'),
    ('housekeeping.manage', 'Przydzielanie i kontrola zadań sprzątania'),
    ('content.manage',      'Zarządzanie treściami dla gości (regulamin, informacje)');

INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id
FROM (VALUES
    ('ADMINISTRATOR', 'hotels.view'),
    ('ADMINISTRATOR', 'hotels.manage'),
    ('ADMINISTRATOR', 'hotels.all'),
    ('ADMINISTRATOR', 'room_types.manage'),
    ('ADMINISTRATOR', 'rooms.manage'),
    ('ADMINISTRATOR', 'users.manage'),
    ('ADMINISTRATOR', 'guests.manage'),
    ('ADMINISTRATOR', 'stays.manage'),
    ('ADMINISTRATOR', 'housekeeping.work'),
    ('ADMINISTRATOR', 'housekeeping.manage'),
    ('ADMINISTRATOR', 'content.manage'),
    ('MANAGER',       'hotels.view'),
    ('MANAGER',       'room_types.manage'),
    ('MANAGER',       'rooms.manage'),
    ('MANAGER',       'guests.manage'),
    ('MANAGER',       'stays.manage'),
    ('MANAGER',       'housekeeping.manage'),
    ('MANAGER',       'content.manage'),
    ('RECEPCJA',      'hotels.view'),
    ('RECEPCJA',      'guests.manage'),
    ('RECEPCJA',      'stays.manage'),
    ('POKOJOWA',      'hotels.view'),
    ('POKOJOWA',      'housekeeping.work'),
    ('TECHNIK',       'hotels.view')
) AS mapping (role_name, permission_code)
JOIN identity.roles r ON r.normalized_name = mapping.role_name
JOIN permissions p    ON p.code = mapping.permission_code;
-- Rooms. Room types are looked up by hotel and name, so ids do not matter.
INSERT INTO rooms (hotel_id, room_type_id, number, floor, cleaning_status, notes)
SELECT h.id, rt.id, data.number, data.floor, data.cleaning_status, data.notes
FROM (VALUES
    ('Hotel Pod Lipami',  'Jednoosobowy',                   '101', 1, 'clean',     NULL),
    ('Hotel Pod Lipami',  'Jednoosobowy',                   '102', 1, 'inspected', NULL),
    ('Hotel Pod Lipami',  'Dwuosobowy standard',            '103', 1, 'dirty',     NULL),
    ('Hotel Pod Lipami',  'Dwuosobowy standard',            '201', 2, 'clean',     'Widok na park'),
    ('Hotel Pod Lipami',  'Dwuosobowy standard',            '202', 2, 'clean',     NULL),
    ('Hotel Pod Lipami',  'Apartament rodzinny',            '301', 3, 'clean',     'Łóżeczko dla dziecka na życzenie'),
    ('Hotel Morskie Oko', 'Dwuosobowy z widokiem na morze', '11',  1, 'clean',     NULL),
    ('Hotel Morskie Oko', 'Dwuosobowy z widokiem na morze', '12',  1, 'dirty',     NULL),
    ('Hotel Morskie Oko', 'Studio',                         '21',  2, 'clean',     NULL),
    ('Hotel Pod Wawelem', 'Dwuosobowy standard',            '1',   0, 'clean',     NULL),
    ('Hotel Pod Wawelem', 'Dwuosobowy standard',            '2',   0, 'in_progress', NULL)
) AS data (hotel_name, room_type_name, number, floor, cleaning_status, notes)
JOIN hotels h      ON h.name = data.hotel_name
JOIN room_types rt ON rt.hotel_id = h.id AND rt.name = data.room_type_name;

UPDATE rooms SET technical_status = 'needs_repair', notes = 'Cieknący kran w łazience'
WHERE number = '202' AND hotel_id = (SELECT id FROM hotels WHERE name = 'Hotel Pod Lipami');

-- Guests belong to a hotel. Children have no e-mail.
INSERT INTO guests (hotel_id, first_name, last_name, email, phone)
SELECT h.id, data.first_name, data.last_name, data.email, data.phone
FROM (VALUES
    ('Hotel Pod Lipami',  'Jan',       'Kowalski',   'jan.kowalski@example.com',   '+48 600 100 200'),
    ('Hotel Pod Lipami',  'Maria',     'Wiśniewska', 'maria.wisniewska@example.com', '+48 600 300 400'),
    ('Hotel Pod Lipami',  'Piotr',     'Zieliński',  'piotr.zielinski@example.com', NULL),
    ('Hotel Pod Lipami',  'Katarzyna', 'Zielińska',  NULL,                          NULL),
    ('Hotel Pod Lipami',  'Ola',       'Zielińska',  NULL,                          NULL),
    ('Hotel Pod Lipami',  'Tomasz',    'Lewandowski','tomasz.lewandowski@example.com', '+48 600 500 600'),
    ('Hotel Morskie Oko', 'Anna',      'Dąbrowska',  'anna.dabrowska@example.com', '+48 601 111 222'),
    ('Hotel Morskie Oko', 'Jan',       'Kowalski',   'jan.kowalski@example.com',   '+48 600 100 200'),
    ('Hotel Pod Wawelem', 'Ewa',       'Mazur',      'ewa.mazur@example.com',      NULL)
) AS data (hotel_name, first_name, last_name, email, phone)
JOIN hotels h ON h.name = data.hotel_name;

-- Stays. Dates are relative to the day the database is created, so the demo
-- always has a past, a current, a today's arrival and a future stay.
-- Price is copied from the room type, as the application will do it.
INSERT INTO stays (room_id, check_in_date, check_out_date, price_per_night, total_price,
                   status, payment_status, check_in_token, checked_out_at, notes)
SELECT r.id,
       current_date + data.from_day,
       current_date + data.to_day,
       rt.price_per_night,
       rt.price_per_night * (data.to_day - data.from_day),
       data.status,
       data.payment_status,
       gen_random_uuid()::text,
       CASE WHEN data.status = 'checked_out' THEN (current_date + data.to_day) + time '10:30' END,
       data.notes
FROM (VALUES
    ('Hotel Pod Lipami',  '101', -6, -3, 'checked_out', 'paid',   NULL),
    ('Hotel Pod Lipami',  '103', -2,  2, 'checked_in',  'paid',   NULL),
    ('Hotel Pod Lipami',  '301', -1,  4, 'checked_in',  'unpaid', 'Rodzina z dzieckiem'),
    ('Hotel Pod Lipami',  '201',  0,  3, 'expected',    'unpaid', 'Przyjazd ok. 18:00'),
    ('Hotel Pod Lipami',  '102',  5,  7, 'expected',    'unpaid', NULL),
    ('Hotel Pod Lipami',  '201',  4,  6, 'cancelled',   'not_required', 'Anulowane telefonicznie'),
    ('Hotel Morskie Oko', '11',  -1,  3, 'checked_in',  'paid',   NULL),
    ('Hotel Pod Wawelem', '1',    2,  5, 'expected',    'unpaid', NULL)
) AS data (hotel_name, room_number, from_day, to_day, status, payment_status, notes)
JOIN hotels h      ON h.name = data.hotel_name
JOIN rooms r       ON r.hotel_id = h.id AND r.number = data.room_number
JOIN room_types rt ON rt.id = r.room_type_id;

-- Guests of each stay; the first one listed is the primary guest.
INSERT INTO stay_guests (stay_id, guest_id, is_primary)
SELECT s.id, g.id, data.is_primary
FROM (VALUES
    ('Hotel Pod Lipami',  '101', -6, 'Jan',       'Kowalski',    true),
    ('Hotel Pod Lipami',  '103', -2, 'Maria',     'Wiśniewska',  true),
    ('Hotel Pod Lipami',  '301', -1, 'Piotr',     'Zieliński',   true),
    ('Hotel Pod Lipami',  '301', -1, 'Katarzyna', 'Zielińska',   false),
    ('Hotel Pod Lipami',  '301', -1, 'Ola',       'Zielińska',   false),
    ('Hotel Pod Lipami',  '201',  0, 'Tomasz',    'Lewandowski', true),
    ('Hotel Pod Lipami',  '102',  5, 'Jan',       'Kowalski',    true),
    ('Hotel Pod Lipami',  '201',  4, 'Maria',     'Wiśniewska',  true),
    ('Hotel Morskie Oko', '11',  -1, 'Anna',      'Dąbrowska',   true),
    ('Hotel Pod Wawelem', '1',    2, 'Ewa',       'Mazur',       true)
) AS data (hotel_name, room_number, from_day, first_name, last_name, is_primary)
JOIN hotels h ON h.name = data.hotel_name
JOIN rooms r  ON r.hotel_id = h.id AND r.number = data.room_number
JOIN stays s  ON s.room_id = r.id AND s.check_in_date = current_date + data.from_day
JOIN guests g ON g.hotel_id = h.id AND g.first_name = data.first_name AND g.last_name = data.last_name;

-- One departure checklist per hotel. Hotels are not listed by name, so it works for any number of hotels.
INSERT INTO checklist_templates (hotel_id, name, task_type, is_active)
SELECT id, 'Sprzątanie po wyjeździe gościa', 'departure', true
FROM hotels;

INSERT INTO checklist_template_items (template_id, position, description, is_required)
SELECT t.id, item.position, item.description, item.is_required
FROM checklist_templates t
CROSS JOIN (VALUES
    (1, 'Wymiana pościeli i ręczników',           true),
    (2, 'Czyszczenie łazienki i toalety',         true),
    (3, 'Odkurzenie i umycie podłogi',            true),
    (4, 'Uzupełnienie kosmetyków i papieru',      true),
    (5, 'Wyniesienie śmieci',                     true),
    (6, 'Sprawdzenie i uzupełnienie minibaru',    false),
    (7, 'Wywietrzenie pokoju',                    false)
) AS item (position, description, is_required)
WHERE t.task_type = 'departure';

-- Guest-facing pages: one published version 1 of each page for every hotel.
INSERT INTO content_pages (hotel_id, page_type, slug, version, title, content, is_published, published_at)
SELECT h.id, page.page_type, page.page_type, 1, page.title, page.content, true, now()
FROM hotels h
CROSS JOIN (VALUES
    ('terms', 'Regulamin hotelu',
     '1. Doba hotelowa trwa od godziny zameldowania do godziny 11:00 dnia wyjazdu.
2. Gość zobowiązany jest do okazania dokumentu tożsamości przy zameldowaniu.
3. W pokojach obowiązuje zakaz palenia tytoniu i e-papierosów.
4. Cisza nocna obowiązuje w godzinach 22:00–6:00.
5. Hotel nie odpowiada za rzeczy pozostawione w pokoju bez nadzoru.'),
    ('privacy', 'Polityka prywatności',
     'Administratorem danych osobowych gości jest hotel.
Dane przetwarzamy w celu realizacji pobytu oraz wypełnienia obowiązków prawnych.
Gość ma prawo dostępu do swoich danych, ich sprostowania oraz żądania usunięcia.'),
    ('info', 'Informacje dla gościa',
     'Śniadania: 7:00–10:30, restauracja na parterze.
Wi-Fi: sieć „Hotel-Gosc”, hasło dostępne w recepcji.
Parking: bezpłatny dla gości hotelu.
Recepcja czynna całą dobę.')
) AS page (page_type, title, content);