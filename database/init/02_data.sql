SET NAMES utf8mb4;
USE BeerMeUpDB;

-- All breweries exhibited at Brewskival 2024 in Helsingborg, Sweden.
-- The beers are well-known beers from each brewery (not necessarily served at the festival).
-- Users and ratings are fictional (AI-generated test data).

-- =========================================================
-- Users (13) - NyfikenNisse and TörstigaTova have no ratings
-- =========================================================
INSERT INTO BeerUser (user_name) VALUES
('HumleDumle'),       -- 1
('SvartaPetter'),     -- 2
('SurGurkan'),        -- 3
('IPApappan'),        -- 4
('MaltMalin'),        -- 5
('BittraBirger'),     -- 6
('LagerLisa'),        -- 7
('PorterPelle'),      -- 8
('CitronClara'),      -- 9
('BryggarBosse'),     -- 10
('NyfikenNisse'),     -- 11 (no ratings)
('TörstigaTova'),     -- 12 (no ratings)
('TåBira');           -- 13

-- =========================================================
-- Breweries (18) - Helsingborgs Bryggeri has no beers in the database
-- =========================================================
INSERT INTO Brewery (name, country) VALUES
('Brewski',                  'Sweden'),          -- 1
('Omnipollo',                'Sweden'),          -- 2
('O/O Brewing',              'Sweden'),          -- 3
('Stigbergets Bryggeri',     'Sweden'),          -- 4
('Poppels Bryggeri',         'Sweden'),          -- 5
('Beerbliotek',              'Sweden'),          -- 6
('Fermenterarna',            'Sweden'),          -- 7
('Hop Notch Brewing',        'Sweden'),          -- 8
('Fjäderholmarnas Bryggeri', 'Sweden'),          -- 9
('Åre Bryggcompagni',        'Sweden'),          -- 10
('Mikkeller',                'Denmark'),         -- 11
('To Øl',                    'Denmark'),         -- 12
('Amager Bryghus',           'Denmark'),         -- 13
('Lervig',                   'Norway'),          -- 14
('Põhjala Brewery',          'Estonia'),         -- 15
('Neon Raptor Brewing Co',   'England'),         -- 16
('Zichovec',                 'Czech Republic'),  -- 17
('Helsingborgs Bryggeri',    'Sweden');          -- 18 (no beers)


-- =========================================================
-- Beers (26): 10 stout/porter, 10 sour, 4 IPA, 2 lager
-- =========================================================
INSERT INTO Beer (brewery_id, name, sort, abv, description, image_url) VALUES
-- Stout & porter
(15, 'Öö',                                'Imperial Baltic Porter',     10.50, 'Mörk som en estnisk vinternatt, med kaffe, kola och choklad',   '/img/beers/stout/oo.jpg'),
(14, 'Konrads Stout',                     'Imperial Stout',             10.40, 'Mörk choklad, kaffe, mörk frukt och lite lakrits',              '/img/beers/stout/konrads-stout.jpg'),
(12, 'Goliat',                            'Imperial Coffee Stout',      10.50, 'Imperial stout bryggd med kaffe och råsocker',                  '/img/beers/stout/goliat.jpg'),
(13, 'Hr. Frederiksen',                   'Imperial Stout',             10.50, 'Kolsvart och fyllig med mycket rostad malt',                    '/img/beers/stout/hr-frederiksen.jpg'),
(11, 'Beer Geek Breakfast',               'Oatmeal Stout',               7.50, 'Havrestout med kaffe, ölet som gjorde Mikkeller känt',          '/img/beers/stout/beer-geek-breakfast.jpg'),
(2,  'Noa Pecan Mud Cake Stout',          'Imperial Stout',             11.00, 'Söt dessertstout med pekannötter och choklad',                  '/img/beers/stout/noa-pecan-mud-cake.jpg'),
(3,  'Arctos Imperial Stout',             'Imperial Stout',             11.00, 'Tung och kolsvart imperial stout',                              '/img/beers/stout/arctos.jpg'),
(13, 'Hr. Frederiksen Væsel Brunch',      'Imperial Oatmeal Stout',     10.70, 'Blandning av Hr. Frederiksen och Mikkellers Beer Geek Brunch',  '/img/beers/stout/hr-frederiksen-vaesel.jpg'),
(12, 'Goliat Bourbon Barrel Aged',        'Barrel Aged Imperial Stout', 13.70, 'Goliat lagrad på bourbonfat',                                   '/img/beers/stout/goliat-bourbon.jpg'),
(15, 'Öö Cognac Barrel Aged',             'Imperial Baltic Porter',     11.50, 'Öö lagrad på konjaksfat',                                       '/img/beers/stout/oo-cognac.jpg'),
-- Sour
(1,  'Passionate Beating',                'Berliner Weisse',             4.00, 'Lätt och syrlig med passionsfrukt',                             '/img/beers/sour/passionate-beating.jpg'),
(1,  'Creamy Carousel',                   'Berliner Weisse',             4.70, 'Krämig och syrlig',                                             '/img/beers/sour/creamy-carousel.jpg'),
(1,  'Disco Danke',                       'Berliner Weisse',             6.00, 'Fruktig och syrlig',                                            '/img/beers/sour/disco-danke.jpg'),
(1,  'Double S & Double M Fruited Sour With Sichuan Pepper', 'Fruited Sour', 5.70, 'Mango, mandarin, jordgubbar och sichuanpeppar',             '/img/beers/sour/double-s-double-m.jpg'),
(4,  'Sourpuss',                          'Sour',                        6.50, 'Syrlig sour från Göteborg',                                     '/img/beers/sour/sourpuss.jpg'),
(5,  'Sour Fruit Ale Strawberry',         'Sour',                        4.50, 'Syrlig med jordgubbar, hallon och blodapelsin',                 '/img/beers/sour/sour-fruit-ale-strawberry.jpg'),
(6,  'Pavlova Sour',                      'Sour',                        6.00, 'Fruktig med passionsfrukt, vanilj och kiwi',                    '/img/beers/sour/pavlova-sour.jpg'),
(7,  'Sour Squeeze',                      'Sour',                        8.00, 'Lime, vingummi och yuzu',                                       '/img/beers/sour/sour-squeeze.jpg'),
(8,  'Pink Paradise Peach & Raspberry Sour', 'Sour',                     4.50, 'Mycket syrlig med persika och hallon',                          '/img/beers/sour/pink-paradise.jpg'),
(16, 'Ninth Birthday Sour',               'Sour',                        8.00, 'Stark sour från England',                                       '/img/beers/sour/ninth-birthday-sour.jpg'),
-- IPA
(1,  'MangoFeber',                        'IPA',                         8.00, 'Brewskis genombrott, bryggd med massor av mango',               '/img/beers/ipa/mangofeber.jpg'),
(3,  'Nelson IPA',                        'IPA',                         7.20, 'Bryggd med Nelson Sauvin-humle',                                '/img/beers/ipa/nelson-ipa.jpg'),
(9,  'Misty Rain IPA',                    'IPA',                         6.00, 'Bryggd på Fjäderholmarna i Stockholm',                          '/img/beers/ipa/misty-rain-ipa.jpg'),
(10, 'Straight Lines IPA',                'IPA',                         6.70, 'IPA från Åre',                                                  '/img/beers/ipa/straight-lines-ipa.jpg'),
-- Lager
(17, 'Krahulík 12',                       'Pilsner',                     5.10, 'Klassisk tjeckisk pilsner med Saaz-humle',                      '/img/beers/pilsner/krahulik-12.jpg'),
(4,  'En Svensk Pilsner',                 'Pilsner',                     4.70, 'Svensk pilsner från Göteborg',                                  '/img/beers/pilsner/en-svensk-pilsner.jpg');

-- =========================================================
-- Flavours (21)
-- =========================================================
INSERT INTO Flavour (name) VALUES
('Kaffe'),          -- 1
('Choklad'),        -- 2
('Vanilj'),         -- 3
('Kola'),           -- 4
('Rostad'),         -- 5
('Rökig'),          -- 6
('Lakrits'),        -- 7
('Citrus'),         -- 8
('Grapefrukt'),     -- 9
('Tropisk frukt'),  -- 10
('Tall'),           -- 11
('Besk'),           -- 12
('Syrlig'),         -- 13
('Hallon'),         -- 14
('Körsbär'),        -- 15
('Passionsfrukt'),  -- 16
('Funkig'),         -- 17
('Maltig'),         -- 18
('Brödig'),         -- 19
('Blommig'),        -- 20
('Jordgubb');       -- 21

-- =========================================================
-- BeerFlavour (link table beer <-> flavour)
-- =========================================================
INSERT INTO BeerFlavour (beer_id, flavour_id) VALUES
(1, 1), (1, 4), (1, 2), (1, 5),
(2, 2), (2, 1), (2, 7),
(3, 1), (3, 5),
(4, 2), (4, 1), (4, 5),
(5, 1), (5, 5), (5, 6), (5, 2),
(6, 2), (6, 4), (6, 3),
(7, 2), (7, 5),
(8, 1), (8, 2),
(9, 1), (9, 3), (9, 4),
(10, 4), (10, 2), (10, 5),
(11, 13), (11, 16),
(12, 13), (12, 3),
(13, 13), (13, 10),
(14, 13), (14, 10), (14, 21),
(15, 13),
(16, 13), (16, 21), (16, 14),
(17, 13), (17, 16), (17, 3),
(18, 13), (18, 8),
(19, 13), (19, 14),
(20, 13),
(21, 10), (21, 12),
(22, 10), (22, 12),
(23, 10), (23, 8),
(24, 12), (24, 11),
(25, 12), (25, 19), (25, 20),
(26, 19);

-- =========================================================
-- Ratings (53) - a user can only rate each beer once
-- Dates are spread over 2024-2026 to test date-based reports
-- =========================================================
INSERT INTO Rating (user_id, beer_id, score, comment, created_at) VALUES
-- HumleDumle
(1, 21, 5, 'Mango i en burk!',                         '2024-09-14 18:30:00'),
(1, 22, 4, NULL,                                       '2024-09-14 19:05:00'),
(1, 23, 4, 'Saftig',                                   '2024-10-02 20:15:00'),
(1, 1,  3, 'För tung för mig',                         '2025-01-18 21:40:00'),
(1, 11, 4, 'Fräsch',                                   '2025-06-07 16:20:00'),
-- SvartaPetter
(2, 1,  5, 'Svart som natten',                         '2024-09-13 20:00:00'),
(2, 2,  5, 'Årets bästa öl',                           '2024-09-13 20:45:00'),
(2, 3,  4, 'Kaffe deluxe',                             '2024-11-22 19:30:00'),
(2, 4,  4, NULL,                                       '2024-12-20 22:10:00'),
(2, 9,  5, 'Värd varenda krona',                       '2025-02-14 21:00:00'),
(2, 6,  5, 'Som en kaka',                              '2025-12-24 15:30:00'),
-- SurGurkan
(3, 11, 5, 'Passionsfruktshimmel',                     '2024-09-14 15:10:00'),
(3, 12, 4, 'Krämig och sur',                           '2024-09-14 15:40:00'),
(3, 14, 4, 'Pepprig och galen',                        '2024-09-14 16:25:00'),
(3, 15, 4, NULL,                                       '2025-03-08 18:00:00'),
(3, 17, 5, 'Som en efterrätt',                         '2025-07-19 17:45:00'),
(3, 18, 3, 'Väldigt sur',                              '2026-06-12 19:20:00'),
-- IPApappan
(4, 21, 4, NULL,                                       '2024-09-13 18:15:00'),
(4, 22, 5, 'Besk och härlig',                          '2024-10-18 20:30:00'),
(4, 24, 4, 'Smakar fjäll',                             '2025-02-01 14:00:00'),
(4, 23, 3, NULL,                                       '2025-08-23 19:50:00'),
-- MaltMalin
(5, 25, 5, 'Riktig tjeckisk pils',                     '2024-09-14 17:00:00'),
(5, 10, 4, 'Konjak och kola',                          '2024-12-31 23:15:00'),
(5, 5,  4, NULL,                                       '2025-04-12 10:30:00'),
(5, 8,  4, NULL,                                       '2025-11-08 20:10:00'),
-- BittraBirger
(6, 24, 5, NULL,                                       '2024-09-13 21:30:00'),
(6, 2,  4, 'Kraftig',                                  '2024-11-09 22:00:00'),
(6, 6,  2, 'Alldeles för söt',                         '2025-01-25 19:15:00'),
(6, 16, 2, 'Inte min grej',                            '2025-06-21 16:40:00'),
(6, 25, 4, 'Krispig',                                  '2026-08-15 18:05:00'),
-- LagerLisa
(7, 25, 5, 'Bästa pilsnern',                           '2024-09-14 14:30:00'),
(7, 16, 3, 'Lite för surt',                            '2025-05-17 15:20:00'),
(7, 23, 3, NULL,                                       '2026-03-28 17:10:00'),
-- PorterPelle
(8, 1,  5, 'Baltisk porter när den är som bäst',       '2024-09-13 19:40:00'),
(8, 5,  5, 'Frukost för ölnördar',                     '2024-10-27 09:30:00'),
(8, 3,  4, NULL,                                       '2024-12-06 21:20:00'),
(8, 7,  4, NULL,                                       '2025-02-22 20:00:00'),
(8, 8,  5, 'Kaffeälskarens dröm',                      '2025-10-11 11:15:00'),
(8, 10, 4, NULL,                                       '2026-11-20 22:30:00'),
-- CitronClara
(9, 18, 5, 'Lime-explosion',                           '2024-09-14 16:50:00'),
(9, 13, 4, 'Discokul',                                 '2024-09-14 17:30:00'),
(9, 19, 4, NULL,                                       '2025-04-26 18:45:00'),
(9, 23, 5, 'Min favorit',                              '2025-09-06 20:00:00'),
(9, 12, 4, NULL,                                       '2026-05-09 16:15:00'),
-- BryggarBosse
(10, 14, 4, NULL,                                      '2024-09-13 17:20:00'),
(10, 9,  5, 'Stark!',                                  '2024-12-14 22:45:00'),
(10, 4,  4, 'En klassiker',                            '2025-03-15 21:10:00'),
(10, 15, 4, NULL,                                      '2025-08-09 19:30:00'),
(10, 7,  4, 'Kolsvart',                                '2026-01-31 20:20:00'),
(10, 22, 3, NULL,                                      '2026-10-03 18:40:00'),
-- TåBira
(13, 15, 5, 'Funkig som en gammal gympasko. Perfekt!', '2025-05-31 18:00:00'),
(13, 13, 4, 'Sur som en gammal strumpa',               '2026-07-04 17:25:00'),
(13, 19, 4, 'Lagom stinkig',                           '2026-12-05 19:00:00');
