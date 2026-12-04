# Select an Empire

- **Type:** Event
- **ID:** `STH_relic_hunters.700`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.700](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.700)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Select an Empire (text key `STH_relic_hunters.700.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

If we want to plunder the wealth of the Galaxy, we must first select a target.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Is a normal country
    - Country flag *"orion_free_states"* is set OR Species class is **Humanoid**
- **Then do:**
  - Remember this as target *"STH_relic_hunters_orion_syndicate_country"*
- **If the following is true:**
  - **For any country where:**
    - Is a normal country
    - Country flag *"yridian_league"* is set OR Species class is **Humanoid**
- **Then do:**
  - Remember this as target *"STH_relic_hunters_yridian_country"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"ferengi_alliance"* is set OR Country flag *"ferengi_cooperative"* is set OR Species class is **Humanoid**
- **Then do:**
  - Remember this as target *"STH_relic_hunters_ferengi_country"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"karemman_foundation"* is set OR Species class is **Humanoid**
- **Then do:**
  - Remember this as target *"STH_relic_hunters_karemman_country"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"norcadian_harmony"* is set OR Species class is **Humanoid**
- **Then do:**
  - Remember this as target *"STH_relic_hunters_norcadian_country"*

## Options (6)

1. \[STH_relic_hunters_mark_country_1.GetName\].
2. \[STH_relic_hunters_mark_country_2.GetName\].
3. \[STH_relic_hunters_mark_country_3.GetName\].
4. \[STH_relic_hunters_mark_country_4.GetName\].
5. \[STH_relic_hunters_mark_country_5.GetName\].
6. Perhaps another time...

## Option 1 of 6: \[STH_relic_hunters_mark_country_1.GetName\].

Button text key: `STH_relic_hunters.700.STH_relic_hunters_mark_country_1`

### Shows if

The option is only shown if:

- Target "STH relic hunters mark country 1" exists

### Effects

- **Target "STH relic hunters mark country 1":**
  - Remember this as target *"STH_relic_hunters_mark_country"*
- Trigger event [STH_relic_hunters.701](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md)

### Triggers events

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)

## Option 2 of 6: \[STH_relic_hunters_mark_country_2.GetName\].

Button text key: `STH_relic_hunters.700.STH_relic_hunters_mark_country_2`

### Shows if

The option is only shown if:

- Target "STH relic hunters mark country 2" exists

### Effects

- **Target "STH relic hunters mark country 2":**
  - Remember this as target *"STH_relic_hunters_mark_country"*
- Trigger event [STH_relic_hunters.701](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md)

### Triggers events

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)

## Option 3 of 6: \[STH_relic_hunters_mark_country_3.GetName\].

Button text key: `STH_relic_hunters.700.STH_relic_hunters_mark_country_3`

### Shows if

The option is only shown if:

- Target "STH relic hunters mark country 3" exists

### Effects

- **Target "STH relic hunters mark country 3":**
  - Remember this as target *"STH_relic_hunters_mark_country"*
- Trigger event [STH_relic_hunters.701](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md)

### Triggers events

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)

## Option 4 of 6: \[STH_relic_hunters_mark_country_4.GetName\].

Button text key: `STH_relic_hunters.700.STH_relic_hunters_mark_country_4`

### Shows if

The option is only shown if:

- Target "STH relic hunters mark country 4" exists

### Effects

- **Target "STH relic hunters mark country 4":**
  - Remember this as target *"STH_relic_hunters_mark_country"*
- Trigger event [STH_relic_hunters.701](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md)

### Triggers events

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)

## Option 5 of 6: \[STH_relic_hunters_mark_country_5.GetName\].

Button text key: `STH_relic_hunters.700.STH_relic_hunters_mark_country_5`

### Shows if

The option is only shown if:

- Target "STH relic hunters mark country 5" exists

### Effects

- **Target "STH relic hunters mark country 5":**
  - Remember this as target *"STH_relic_hunters_mark_country"*
- Trigger event [STH_relic_hunters.701](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md)

### Triggers events

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)

## Option 6 of 6: Perhaps another time...

Button text key: `STH_relic_hunters.700.nope`

### Effects

- Gain Latinum +5

## Triggers (1)

Events this event fires:

- [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`) <- **this event**
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.704.md) (`STH_relic_hunters.704`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.706.md) (`STH_relic_hunters.706`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.707.md) (`STH_relic_hunters.707`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.708.md) (`STH_relic_hunters.708`)
- depth 5: [Insertion Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.719.md) (`STH_relic_hunters.719`)
- depth 5: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.711.md) (`STH_relic_hunters.711`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 5: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.713.md) (`STH_relic_hunters.713`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.714.md) (`STH_relic_hunters.714`)
- depth 5: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.715.md) (`STH_relic_hunters.715`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.716.md) (`STH_relic_hunters.716`)
- depth 5: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.717.md) (`STH_relic_hunters.717`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.718.md) (`STH_relic_hunters.718`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.720.md) (`STH_relic_hunters.720`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.721.md) (`STH_relic_hunters.721`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.722.md) (`STH_relic_hunters.722`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.723.md) (`STH_relic_hunters.723`)
- depth 6: [They have landed on \[STH_relic_hunters_mark_country.Capital.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.724.md) (`STH_relic_hunters.724`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [The local branch office was helpful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.725.md) (`STH_relic_hunters.725`)
- depth 7: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.726.md) (`STH_relic_hunters.726`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.727.md) (`STH_relic_hunters.727`)
- depth 7: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.728.md) (`STH_relic_hunters.728`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.729.md) (`STH_relic_hunters.729`)
- depth 7: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.730.md) (`STH_relic_hunters.730`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.731.md) (`STH_relic_hunters.731`)
- depth 7: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.732.md) (`STH_relic_hunters.732`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.733.md) (`STH_relic_hunters.733`)
- depth 8: [Location Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.734.md) (`STH_relic_hunters.734`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.735.md) (`STH_relic_hunters.735`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.736.md) (`STH_relic_hunters.736`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.737.md) (`STH_relic_hunters.737`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.738.md) (`STH_relic_hunters.738`)
- depth 8: [The night before...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.739.md) (`STH_relic_hunters.739`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md) (`STH_relic_hunters.740`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.741.md) (`STH_relic_hunters.741`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.742.md) (`STH_relic_hunters.742`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.743.md) (`STH_relic_hunters.743`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.744.md) (`STH_relic_hunters.744`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.745.md) (`STH_relic_hunters.745`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.746.md) (`STH_relic_hunters.746`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.747.md) (`STH_relic_hunters.747`)
- depth 9: [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.748.md) (`STH_relic_hunters.748`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.749.md) (`STH_relic_hunters.749`)
- depth 9: [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`)
- depth 8: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`)
- depth 10: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.752.md) (`STH_relic_hunters.752`)
- depth 8: [They are tracking us!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.753.md) (`STH_relic_hunters.753`)
- depth 10: [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.754.md) (`STH_relic_hunters.754`)
- depth 9: [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.755.md) (`STH_relic_hunters.755`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)
- depth 10: [A Successful Heist!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.759.md) (`STH_relic_hunters.759`)
- depth 9: [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.757.md) (`STH_relic_hunters.757`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.758.md) (`STH_relic_hunters.758`)
- depth 11: [One of our cultural treasures was stolen!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7001.md) (`STH_relic_hunters.7001`)
- depth 11: [One of our cultural treasures was stolen!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7002.md) (`STH_relic_hunters.7002`)
- depth 11: [We have discovered the thieves!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7003.md) (`STH_relic_hunters.7003`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
