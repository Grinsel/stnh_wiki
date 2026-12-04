# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.6`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.6](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** De Declaratem (text key `STH_deDeclaratem_event.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_deDeclaratem1` ([image](https://www.stnewhorizons.org/pictures/deDeclaratem1.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to plan an away team to the UESP Manhire.

However, moments before departure a power surge was detected in the Manhire's Warp Ring assembly. Within seconds the surge cascaded through the protective shielding of the Warp Core, triggering a core breach. While the \[Root.GetFleetName\] was relatively close to the Manhire, the core breach effect was heavily dissipated by the proximity to \[deDeclaratemBlackHole.GetName\], resulting in only minor damage.

While \[Root.Owner.GetName\] historians and the descendents of the Manhire's crew will be glad to know the fate of the vessel, many will wonder if Captain \[Root.GetLeaderName\]'s haste may have killed a crew which had survived for so long within the black hole.

**Condition** (this text is used if):

- **The owner:**
  - Is an Earth story empire OR Species class is **Humanoid**

## Description variant 2 of 3

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to plan an away team to the UESP Manhire.

However, moments before departure a power surge was detected in the Manhire's Warp Ring assembly. Within seconds the surge cascaded through the protective shielding of the Warp Core, triggering a core breach. While the \[Root.GetFleetName\] was relatively close to the Manhire, the core breach effect was heavily dissipated by the proximity to \[deDeclaratemBlackHole.GetName\], resulting in only minor damage.

While \[humanCountry.GetName\] historians and the descendents of the Manhire's crew will be glad to know the fate of the vessel, many will wonder if Captain \[Root.GetLeaderName\]'s haste may have killed a crew which had survived for so long within the black hole.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Is an Earth story empire OR Species class is **Humanoid**
- **For any country where:**
  - Is an Earth story empire OR Species class is **Humanoid**
  - **Not:** Is the same as The root scope -> The owner
  - Has communications with The root scope -> The owner

## Description variant 3 of 3

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to plan an away team to the UESP Manhire.

However, moments before departure a power surge was detected in the Manhire's Warp Ring assembly. Within seconds the surge cascaded through the protective shielding of the Warp Core, triggering a core breach. While the \[Root.GetFleetName\] was relatively close to the Manhire, the core breach effect was heavily dissipated by the proximity to \[deDeclaratemBlackHole.GetName\], resulting in only minor damage.

Captain \[Root.GetLeaderName\] ponders whether \[shipLeader.GetHerHis\] haste may have killed a crew which had survived for so long within the black hole.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Is an Earth story empire OR Species class is **Humanoid**
- **Any one of:**
  - **For any country where:**
    - Is an Earth story empire OR Species class is **Humanoid**
    - **Not:** Is the same as The root scope -> The owner
    - **Not:** Has communications with The root scope -> The owner
  - **None of the following:**
    - **For any country where:**
      - Is an Earth story empire OR Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipLeader"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_deDeclaratem_event.6.a`

### Effects

- ***Behind the scenes:***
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
  - **The owner:**
    - **Small Scaling Research Reward:**
      - Research Type: Physics Research

## Triggered By (2)

Events that fire this event:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) - via option 2 "Scan the vessel in more detail."
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`) - via option 2 "Scan the vessel in more detail."

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`) <- **this event**
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
