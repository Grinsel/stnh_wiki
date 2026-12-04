# Captain \[UESPManhireCaptain.GetName\]'s Thanks

- **Type:** Event
- **ID:** `STH_deDeclaratem_event.10`
- **Listed in:** [Events > STH_deDeclaratem_event](https://www.stnewhorizons.org/ai/events/groups/sth-dedeclaratem-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.10](https://www.stnewhorizons.org/events.html?namespace=STH_deDeclaratem_event&selectedEvent=STH_deDeclaratem_event.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_deDeclaratem_event` (faction: generic, category: anomaly, 15 events)
- **Title:** Captain \[UESPManhireCaptain.GetName\]'s Thanks (text key `STH_deDeclaratem_event.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `FROM`
- **Picture:** `xcv330_room` ([image](https://www.stnewhorizons.org/pictures/xcv330_room.webp))
- **Source file:** `STH_anomaly_deDeclaratem.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Thank you so much for saving the Manhire and my crew. When we became trapped in that black hole we were all sure that was the end...

It's been so long though, our families back home will have forgotten us surely?

**Condition** (this text is used if):

- Is an Earth story empire OR Species class is **Humanoid**

## Description variant 2 of 2

Thank you so much for saving the Manhire and my crew. When we became trapped in that black hole we were all sure that was the end...

Can we beg one more favour? Can you provide us passage home?

**Condition** (this text is used if):

- **None of these:**
  - Is an Earth story empire
  - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"UESPManhireCaptain"* is set
  - Remember this as target *"UESPManhireCaptain"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"UESPManhire"* is set
  - Remember this as target *"UESPManhire"*

## Options (4)

1. How did you become trapped?
2. You've earned a rest.
3. We shall arrange transport.
4. First we need to... debrief.

## Option 1 of 4: How did you become trapped?

Button text key: `STH_deDeclaratem_event.10.d`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Ah, well... that's what I'd like to know too! We were cruising at Warp 2 to Vulcan when we seem to have entered a wormhole of some sort. When we emerged the Manhire was barely a hundred kilometres from the event horizon of a black hole! I guess the black hole intersected the path of the wormhole just as we were passing.

## Option 2 of 4: You've earned a rest.

Button text key: `STH_deDeclaratem_event.10.a`

### Shows if

The option is only shown if:

- Is an Earth story empire OR Species class is **Humanoid**

## Option 3 of 4: We shall arrange transport.

Button text key: `STH_deDeclaratem_event.10.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Is an Earth story empire
  - Species class is **Humanoid**

### Effects

- Medium Large Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - **Target "UESPManhireCaptain":**
    - **Kill leader:**
      - Show Notification: **no**

## Option 4 of 4: First we need to... debrief.

Button text key: `STH_deDeclaratem_event.10.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Is an Earth story empire
  - Species class is **Humanoid**
- **None of these:**
  - Pacifist Country Traditions: **yes**
  - Egalitarian Country Traditions: **yes**

### Effects

- **Target "UESPManhireCaptain":**
  - **Kill leader:**
    - Show Notification: **no**
- Medium Fixed Society Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`) - via its own effects (not a specific option)
- [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.1.md) (`STH_deDeclaratem_event.1`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.2.md) (`STH_deDeclaratem_event.2`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.3.md) (`STH_deDeclaratem_event.3`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.4.md) (`STH_deDeclaratem_event.4`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.5.md) (`STH_deDeclaratem_event.5`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.6.md) (`STH_deDeclaratem_event.6`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.7.md) (`STH_deDeclaratem_event.7`)
- depth 1: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.8.md) (`STH_deDeclaratem_event.8`)
- depth 2: [Research Opportunities](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.9.md) (`STH_deDeclaratem_event.9`)
- depth 2: [Captain \[UESPManhireCaptain.GetName\]'s Thanks](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.10.md) (`STH_deDeclaratem_event.10`) <- **this event**
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.12.md) (`STH_deDeclaratem_event.12`)
- depth 2: [De Declaratem](https://www.stnewhorizons.org/ai/events/STH_deDeclaratem_event.11.md) (`STH_deDeclaratem_event.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
