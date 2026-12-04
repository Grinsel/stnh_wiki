# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.8`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** De Declaratem (text key `STH_deDeclaratem_event.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deDeclaratem1` ([image](https://www.stnewhorizons.org/pictures/deDeclaratem1.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Manhire proves an easy target for the lightly armed \[Root.GetFleetName\]. The experience gained by the crew and materials salvaged seems to weigh poorly against the damage done to relations between the \[Root.Owner.GetName\] and the \[humanCountry.GetName\].

**Condition** (this text is used if):

- **For any country where:**
  - Is an Earth story empire OR Species class is **Humanoid**
  - **Not:** Is the same as The root scope -> The owner
  - Has communications with The root scope -> The owner

## Description variant 2 of 2

The Manhire proves an easy target for the lightly armed \[Root.GetFleetName\]. The experience gained by the crew and materials salvaged seems to weigh poorly against the potential for study of the vessel's unknown makers, however.

**Condition** (this text is used if):

- **Any one of:**
  - **For any country where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - **Not:** Has communications with The root scope -> The owner
  - **For any country where:**
    - **None of these:**
      - Is an Earth story empire
      - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - Has communications with The root scope -> The owner
  - Remember this as target *"humanCountry"*
- **The star system:**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Xcv247
    - **Create Ambient Object:**
      - Type: Explosion Particle Object
      - Location: This
      - +10 Duration
      - Use 3d Location: **yes**
      - **Entity Offset:**
        - `min = 0`
        - `max = 0`
      - **Entity Offset Angle:**
        - `min = 0`
        - `max = 0`
      - **Entity Offset Height:**
        - `min = 0`
        - `max = 0`
      - Entity Scale To Size: **yes**
      - +100 Scale
    - Destroy Ambient Object: This

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_deDeclaratem_event.8.a`

### Effects

- **The leader:**
  - +1 Add Skill
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Engineering Research
- **If the following is true:**
  - Target "humanCountry" exists
- **Then do:**
  - **If the following is true:**
    - **Target "humanCountry":**
      - Has communications with The root scope -> The owner
  - **Then do:**
    - **Target "humanCountry":**
      - Apply opinion modifier *"opinion_insult"* towards The root scope -> The owner

## Triggered By (1)

Events that fire this event:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) - via option 4 "Target practice!"

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`) <- **this event**
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
