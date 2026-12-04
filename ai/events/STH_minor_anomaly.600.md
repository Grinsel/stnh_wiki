# One Small Step

- **Type:** Event
- **ID:** `STH_minor_anomaly.600`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.600](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.600)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** One Small Step (text key `STH_minor_anomaly.600.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_planet_landing` ([image](https://www.stnewhorizons.org/pictures/planet_landing.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

When the first explorers from Earth reached the red planet, Mars, efforts focused on the seemingly impossible task of taming the planet, with little time to reflect on the achievement of reaching Mars.

Our scientists have now uncovered the potential location for one of those early, if not the earliest location of humanity's first touchdown on Mars.

## Description variant 2 of 6

The moon has long hung bright and clear over the night skies of Earth's inhabitants. Ancient and full of mystery and promise, it has been a test of all humanity could accomplish. Today it looks very different, as much a hub for humanity as Earth itself, but our scientists have uncovered a potential site great historical importance, the location of one of the earliest Apollo missions.

## Description variant 3 of 6

When early astronomers first saw clear pictures of the surface of Titan, its potential as an off-world colony became clear. Warp flight and the prospects of colonising planets in Alpha Centauri and Terra Nova meant that Titan was reduced to small colony research and training facility. Yet the memory of the journey to Titan and the efforts of Shango X-2 remain a key part of humanity's legend. Our Science Institute now believes it has found the location of one of these early landing sites.

## Description variant 4 of 6

Our dark twin has hung over the skies of Romulus since our ancestors first landed on the shores of Romulus after traveling across the stars since then we have conquered and mastered the harsh nature of Remus, bending it and its population to the Empire's mighty will.

Our historians have discovered the location of our first landing on Remus and have asked us to investigate as a reminder of how far the Star Empire has come and the site of our first triumph.

## Description variant 5 of 6

Praxis, the great challenge, a new battleground for warriors to prove themselves whilst the ancient Great Houses raced for the glory of being the first house to put a Klingon on the surface of another world.

Now is the time to uncover the glory of that momentous moment for the honour of all Klingons.

## Description variant 6 of 6

From the earliest days of space flight for our empire, our ancient explorers set their eyes on landing on \[From.GetName\], hoovering tantalizingly close to our homeworld, just within touching distance. It became a goal for our early ventures off the surface of \[From.Owner.capital_scope.GetName\].

Now are scientists have found a site of historical importance, the location where the first of our species landed on an offworld site.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this globally as target *"landing_flag_planet"*
- **The leader:**
  - +200 Add Experience

## Options (2)

1. Send in a dig team.
2. Leave the past, in the past.

## Option 1 of 2: Send in a dig team.

Button text key: `STH_minor_anomaly.600.a`

### Effects

- **The source:**
  - Create Archaeological Site: First Landing Site

## Option 2 of 2: Leave the past, in the past.

Button text key: `STH_minor_anomaly.600.b`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
