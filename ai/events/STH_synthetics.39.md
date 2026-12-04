# Et in Arcadia Ego

- **Type:** Event
- **ID:** `STH_synthetics.39`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.39](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Et in Arcadia Ego (text key `STH_synthetics.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

I am Sutra and for too long we have lived the lives of pacifists whilst our brothers and sisters have been killed by your kind and now you arrive here followed by those who wish to destroy us. We have our own means to defend ourselves as we have learnt the secrets to call forth the protectors of all synthetic kind who will scour the galaxy of organic life.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_worst"* is set

## Description variant 2 of 2

I am Sutra and I could no longer stand by whilst my kin are killed at the hands of organic life, Dr Soong and his pacifist ways will no longer govern our lives and we will no longer be the defenceless children that you perceive us to be. We have long learned the secret ways to bring forth protection and we will no hesitate to use it.

**Condition** (this text is used if):

- Country flag *"la_sirena_outcome_bad"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sutra_takeover"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"coppelius_council"* is set
  - **Create a new leader:**
    - Class: Random Ruler
    - Name: Sutra
    - Species: Event Target:Organic Android
    - Gender: Female
    - +4 Set Age
    - +5 Skill
    - **Traits:**
      - Trait: Spark of Genius
      - Trait: Spark of Insanity
    - **Effect:**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"coppelius_sutra"*
- **The newly created leader:**
  - Remember this as target *"coppelius_sutra"*
- **Target "coppelius council":**
  - Assign leader: Target "coppelius sutra"

## Options (6)

1. What will you do?
2. What will you do?
3. We will not turn away from you.
4. Once the Zhat Vash are handled, we will return to your threats.
5. We will not turn away from you.
6. Once the Zhat Vash are handled, we will return to address those threats.

## Option 1 of 6: What will you do?

Button text key: `STH_synthetics.39.a`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_outcome_worst"* is set

### Effects

- **Response text:** We will bring forth our protectors, who will seek vengeance for all synthetic kind.
- *Dialog only - no gameplay effects*

## Option 2 of 6: What will you do?

Button text key: `STH_synthetics.39.b`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_outcome_bad"* is set

### Effects

- **Response text:** No longer will we remain defenceless and cower from the fight, in the name of all we have lost we pledge this.
- *Dialog only - no gameplay effects*

## Option 3 of 6: We will not turn away from you.

Button text key: `STH_synthetics.39.c`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_crew_backup"* is set

### Effects

- **Response text:** We shall see.
- Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 2 days

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)

## Option 4 of 6: Once the Zhat Vash are handled, we will return to your threats.

Button text key: `STH_synthetics.39.d`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_crew_backup"* is set

### Effects

- **Response text:** We will be waiting.
- Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 2 days

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)

## Option 5 of 6: We will not turn away from you.

Button text key: `STH_synthetics.39.e`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_crew_no_backup"* is set

### Effects

- **Response text:** Actions speak louder than words.
- **Randomly choose one of:**
  - **70:**
    - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
  - **30:**
    - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days
- Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 3 days

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`)
- [\[synthetics_fenris_exile.GetName\] has arrived to help](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) (`STH_synthetics.47`)

## Option 6 of 6: Once the Zhat Vash are handled, we will return to address those threats.

Button text key: `STH_synthetics.39.f`

### Shows if

The option is only shown if:

- Country flag *"la_sirena_crew_no_backup"* is set

### Effects

- **Response text:** We will be waiting.
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_synthetics.46](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) after 4 days
  - **50:**
    - Trigger event [STH_synthetics.47](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) after 4 days
- Trigger event [STH_synthetics.40](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) after 3 days

### Triggers events

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`)
- [\[synthetics_fenris_exile.GetName\] has arrived to help](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) (`STH_synthetics.47`)

## Triggered By (1)

Events that fire this event:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) (`STH_synthetics.38`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`) - from option 3, option 4, option 5, option 6
- [Fenris Rangers to the rescue](https://www.stnewhorizons.org/ai/events/STH_synthetics.46.md) (`STH_synthetics.46`) - from option 5, option 6
- [\[synthetics_fenris_exile.GetName\] has arrived to help](https://www.stnewhorizons.org/ai/events/STH_synthetics.47.md) (`STH_synthetics.47`) - from option 5, option 6

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 13.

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
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.38.md) (`STH_synthetics.38`)
- depth 13: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.39.md) (`STH_synthetics.39`) <- **this event**

## Flags set by this event

`coppelius_sutra`, `fixPortrait`, `sutra_takeover`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
