# De Declaratem

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.5`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.5)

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

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to lead an away team to the UESP Manhire. While sensors were unable to detect lifesigns due to the interference from \[deDeclaratemBlackHole.GetName\], it is soon apparent that the crew are alive.

The ship appears to have been rigged to maintain a low level warp field, which was sufficient when coupled with conventional thrusters to preserve the vessel in a long spiral around the singularity. The subroutines written to oversee the process while the crew entered cryo-stasis pods flawlessly balanced the power requirements of the engines with those of the pods.

While the crew require medical attention, all appear to have survived. The ship itself needs only minor repairs in order to return to full operational status.

**Condition** (this text is used if):

- **The owner:**
  - Is an Earth story empire OR Species class is **Humanoid**

## Description variant 2 of 3

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to lead an away team to the UESP Manhire. While sensors were unable to detect lifesigns due to the interference from \[deDeclaratemBlackHole.GetName\], it is soon apparent that the crew are alive.

The ship appears to have been rigged to maintain a low level warp field, which was sufficient when coupled with conventional thrusters to preserve the vessel in a long spiral around the singularity. The subroutines written to oversee the process while the crew entered cryo-stasis pods flawlessly balanced the power requirements of the engines with those of the pods.

While the crew require medical attention, all appear to have survived. The ship itself needs only minor repairs in order to return to full operational status.

**Condition** (this text is used if):

- **None of the following:**
  - **The owner:**
    - Is an Earth story empire OR Species class is **Humanoid**
- **For any country where:**
  - Is an Earth story empire OR Species class is **Humanoid**
  - **Not:** Is the same as The root scope -> The owner
  - Has communications with The root scope -> The owner

## Description variant 3 of 3

Scans prove mostly ineffective, forcing Captain \[Root.GetLeaderName\] to lead an away team to the UESP Manhire. While sensors were unable to detect lifesigns due to the interference from \[deDeclaratemBlackHole.GetName\], it is soon apparent that the crew are alive.

The ship appears to have been rigged to maintain a low level warp field, which was sufficient when coupled with conventional thrusters to preserve the vessel in a long spiral around the singularity. The subroutines written to oversee the process while the crew entered cryo-stasis pods flawlessly balanced the power requirements of the engines with those of the pods.

While the crew require medical attention, all appear to have survived. The ship itself needs only minor repairs in order to return to full operational status.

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

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_deDeclaratem_event.5.a`

### Effects

- ***Behind the scenes:***
  - **The star system:**
    - **Random System Ambient Object:**
      - **Where:**
        - Has Ambient Object Flag: Xcv247
      - Destroy Ambient Object: This
  - **The owner:**
    - **Create a new species:**
      - Name: Human
      - Class: Humanoid
      - Portrait: Human
      - Traits:
    - **Create a new leader:**
      - Species: Last Created Species
      - Class: Scientist
      - Sub Type: Survey
      - Name:
      - **Traits:**
        - Trait: Spark of Genius
      - +2 Skill
    - **The newly created leader:**
      - **If the following is true:**
        - Gender: Female
      - **Then do:**
        - Rename to **"Maryanne Webb"**
      - **Otherwise:**
        - Rename to **"Colin Webb"**
    - **Create a new fleet:**
      - Name: UESP Manhire
      - **Effect:**
        - Transfer ownership to: The root scope -> The owner
        - **Create a new ship:**
          - Name: UESP Manhire XCV-247
          - Design: Declaration
          - Prefix: **no**
        - Set Location: Root
    - **The newly created fleet:**
      - Assign leader: last_created_leader
      - Set fleet flag *"UESPManhire"*
    - **The newly created leader:**
      - Set leader flag *"UESPManhireCaptain"*
    - **Small Scaling Research Reward:**
      - Research Type: Physics Research

### Flags set

`UESPManhire`, `UESPManhireCaptain`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_deDeclaratem_event.9](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) after 7 days (random delay up to 3 days)
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_deDeclaratem_event.10](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) after 7 days (random delay up to 3 days)

## Triggered By (2)

Events that fire this event:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`) - via option 2 "Scan the vessel in more detail."
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`) - via option 2 "Scan the vessel in more detail."

## Triggers (2)

Events this event fires:

- [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`) - from the event's own effects (not a specific option)
- [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`) <- **this event**
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

## Flags set by this event

`UESPManhire`, `UESPManhireCaptain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
