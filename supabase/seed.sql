-- SAMPLE DRAGONS (placeholder copy). Mirrors src/lib/sample-dragons.ts.
-- Sample owner profiles aren't seeded because they need real auth users.
insert into public.dragons
  (slug, name, favorite_snack, personality, description, color_primary, color_secondary, color_detail, status, etsy_url)
values
  ('ember', 'Ember', 'toasted marshmallows', 'Shy, brave when it counts',
   'Ember hatched in a cozy pile of laundry and has been collecting warm things ever since. She hides behind your sleeve at parties but will gladly guard your snacks all night. Her favorite spot is the sunniest windowsill.',
   '#B4380F', '#6B3FA0', '#4A3F38', 'adopted', null),
  ('moss', 'Moss', 'rain-washed clover', 'Sleepy, loves puddles',
   'Moss naps through most of the morning and wakes up the moment it starts to rain. He believes every puddle is a tiny lake worth exploring. He is very gentle and will share his blanket with anyone.',
   '#2F6B3A', '#5A4B8A', '#3B4A3E', 'available', 'https://www.etsy.com/'),
  ('pip', 'Pip', 'popcorn, one kernel at a time', 'Chaotic, tiny, loud',
   'Pip is the smallest dragon in the den and makes sure everyone knows she is there. She has never met a shoelace she didn''t want to untie. Underneath the noise is a very loyal friend.',
   '#B0234F', '#1F6680', '#4A3640', 'adopted', null),
  ('nimbus', 'Nimbus', 'vanilla cloud cookies', 'Dreamy cloud-watcher',
   'Nimbus spends long afternoons naming the shapes in the clouds. He is sure one of them looked exactly like him. He hums quietly when he is happy, which is most of the time.',
   '#2E5C8A', '#6B3FA0', '#3A4250', 'available', 'https://www.etsy.com/'),
  ('saffron', 'Saffron', 'honey toast', 'Bossy but generous',
   'Saffron runs the den with a firm paw and a soft heart. She decides who sits where and who gets the last cookie. Somehow, everyone always ends up with exactly what they wanted.',
   '#8F4A00', '#A0306B', '#4A3A2A', 'adopted', null),
  ('juniper', 'Juniper', 'blueberries', 'Curious, collects pebbles',
   'Juniper never goes on a walk without coming back with a pocketful of pebbles. Each one has a name and a story. She is looking for a human who doesn''t mind a few rocks in the laundry.',
   '#1E6B6B', '#7A3E8F', '#36433F', 'available', 'https://www.etsy.com/');
