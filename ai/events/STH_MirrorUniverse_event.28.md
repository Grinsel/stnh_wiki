# Loyalist Victory

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.28`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.28](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Loyalist Victory (text key `STH_MirrorUniverse_event.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_loyalist_mutiny` ([image](https://www.stnewhorizons.org/pictures/loyalist_mutiny.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] and the small group of loyal crew aboard the Defiant stormed Engineering and fought courageously, but ultimately, their attempt failed despite outnumbering the mutineers that were stationed there. \[mutiny_leader.GetName\] had \[defiant_leader.GetName\] swiftly executed and has assumed their position in command of the Defiant.

Now the Defiant is on course for the Sol system, so that the \[terran_empire.GetName\]'s scientists can hopefully reverse engineer the technology on the Defiant and equip more ships with the futuristic technology.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - Remember this as target *"mutiny_leader"*

## Options (1)

1. We need this technology!

## Option 1 of 1: We need this technology!

Button text key: `STH_MirrorUniverse_event.28.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"USS_Defiant"* is set
    - **The fleet:**
      - **The leader:**
        - Lose trait: **Defiant Captain**
      - **Kill leader:**
        - Show Notification: **no**
      - Assign leader: Target "mutiny leader"
      - **The leader:**
        - Gain trait: **Defiant Captain**
        - Gain trait: **Legendary Admiral**
        - Set leader flag *"sthero"*
- **Abort Special Project:**
  - Type: Crush the Rebellion
- **Enable special project:**
  - Name: Study the Defiant
  - Location: Event Target:Terran Empire.Capital Scope
  - Owner: Root

### Flags set

`sthero`

## Triggered By (1)

Events that fire this event:

- [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`) - via option 2 "Capture Engineering!"

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`)
- depth 3: [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`)
- depth 4: [Loyalist Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.28.md) (`STH_MirrorUniverse_event.28`) <- **this event**

## Flags set by this event

`sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
