# Broken Pieces

- **Type:** Event
- **ID:** `STH_synthetics.36`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.36](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Broken Pieces (text key `STH_synthetics.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Hello, my name is Altan Inigo Soong former chief of synthetic research within \[romulan_nova_rescue_country.GetName\]. I fled here with \[admonition_scientist_exile_2.GetName\] many years ago to continue developing our Android children. On behalf of all of us on Coppelius we thank you for bringing our daughter's Dahj and Soji back to us. Our scanners detect a large fleet on course to arrive at Coppelius in a few days. The safety of our community is of utmost importance to us.

**Condition** (this text is used if):

- Country flag *"both_daughters_of_data"* is set

## Description variant 2 of 4

Hello, my name is Altan Inigo Soong former chief of synthetic research within \[romulan_nova_rescue_country.GetName\]. I fled here with \[admonition_scientist_exile_2.GetName\] many years ago to continue developing our Android children. Our whole colony grieves for the loss of our beloved Dahj and Soji and the anger at losing them will come later, but for now we have more pressing matters, our scanners detect a large fleet on course to arrive at Coppelius in a few days. The safety of our community is of utmost importance to us.

**Condition** (this text is used if):

- Country flag *"la_sirena_crew_ashaDahj_dead"* is set AND Country flag *"la_sirena_crew_ashaSoji_dead"* is set

## Description variant 3 of 4

Hello, my name is Altan Inigo Soong former chief of synthetic research within \[romulan_nova_rescue_country.GetName\]. I fled here with \[admonition_scientist_exile_2.GetName\] many years ago to continue developing our Android children. Our whole colony grieves for the loss of our beloved Dahj, but at least you have returned Soji to us. We will seek justice for Dahj, but for now we have more pressing matters, as our scanners detect a large fleet on course to arrive at Coppelius in a few days. The safety of our community is of utmost importance to us.

**Condition** (this text is used if):

- Country flag *"la_sirena_crew_ashaDahj_alive"* is set AND Country flag *"la_sirena_crew_ashaSoji_dead"* is set

## Description variant 4 of 4

Hello, my name is Altan Inigo Soong former chief of synthetic research within \[romulan_nova_rescue_country.GetName\]. I fled here with \[admonition_scientist_exile_2.GetName\] many years ago to continue developing our Android children. Our whole colony grieves for the loss of our beloved Soji, but at least you have returned Dahj to us. We will seek justice for Soji, but for now we have more pressing matters, as our scanners detect a large fleet on course to arrive at Coppelius in a few days. The safety of our community is of utmost importance to us.

**Condition** (this text is used if):

- Country flag *"la_sirena_crew_ashaDahj_dead"* is set AND Country flag *"la_sirena_crew_ashaSoji_alive"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Pool Leader:**
  - **Where:**
    - Leader flag *"admonition_scientist"* is set
  - Transfer ownership to: Target "coppelius council"
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_dead"* is set
  - Country flag *"la_sirena_crew_ashaSoji_alive"* is set
- **Then do:**
  - Set country flag *"one_daughters_of_data"*
- **If the following is true:**
  - Country flag *"la_sirena_crew_ashaDahj_alive"* is set
  - Country flag *"la_sirena_crew_ashaSoji_dead"* is set
- **Then do:**
  - Set country flag *"one_daughters_of_data"*

## Options (6)

1. Tell us about yourselves.
2. Tell us about the Androids.
3. We called for backup, which should arrive shortly.
4. How can we help?
5. We will help you.
6. You are on your own.

## Option 1 of 6: Tell us about yourselves.

Button text key: `STH_synthetics.36.a`

### Effects

- **Response text:** Coppelius Station was founded by a pair of scientists a number of years ago to develop and give a fresh start to a new species of Androids, free from the scrutiny of the galaxy.
- *Dialog only - no gameplay effects*

## Option 2 of 6: Tell us about the Androids.

Button text key: `STH_synthetics.36.b`

### Effects

- **Response text:** A half-century after the first androids were created, the duo of Altan Inigo Soong and \[admonition_scientist_exile_2.GetName\], working together in seclusion on Coppelius, created these androids via fractal neuronic cloning, using a positronic neuron from the original source. A consequence of the fractal neuronic cloning process was that these androids were created in identical pairs.
- *Dialog only - no gameplay effects*

## Option 3 of 6: We called for backup, which should arrive shortly.

Button text key: `STH_synthetics.36.c`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_crew_backup"* is set

### Effects

- **Response text:** We regret that you have brought more people to our corner of the galaxy, but we can not dwell on that right now.
- *Dialog only - no gameplay effects*

## Option 4 of 6: How can we help?

Button text key: `STH_synthetics.36.d`

### Effects

- **Response text:** We have minimal defences here as we are a pacifist colony, please do not let our haven be destroyed.
- *Dialog only - no gameplay effects*

## Option 5 of 6: We will help you.

Button text key: `STH_synthetics.36.e`

### Effects

- Trigger event [STH_synthetics.37](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) after 1 days
- Set country flag *"synthetics_help"*
- **Pick a random owned fleet:**
  - **Where:**
    - **The leader:**
      - Leader flag *"la_sirena_crew_leader"* is set
  - Trigger event [STH_synthetics.301](https://www.stnewhorizons.org/ai/events/STH_synthetics.301.md)

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- [`STH_synthetics.301`](https://www.stnewhorizons.org/ai/events/STH_synthetics.301.md)

### Flags set

`synthetics_help`

## Option 6 of 6: You are on your own.

Button text key: `STH_synthetics.36.f`

### Effects

- Trigger event [STH_synthetics.37](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) after 1 days
- Set country flag *"synthetics_reject"*

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)

### Flags set

`synthetics_reject`

## Triggered By (1)

Events that fire this event:

- [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`) - via option 1 "Contact command for backup.", option 2 "Maintain radio silence."

## Triggers (2)

Events this event fires:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`) - from option 5, option 6
- [`STH_synthetics.301`](https://www.stnewhorizons.org/ai/events/STH_synthetics.301.md) - from option 5

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`) <- **this event**

## Flags set by this event

`one_daughters_of_data`, `synthetics_help`, `synthetics_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
