# Dented Morale

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.18`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.18](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.18)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Dented Morale (text key `STH_MirrorUniverse_event.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_defiant_earth` ([image](https://www.stnewhorizons.org/pictures/defiant_earth.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] has ordered the crew of the Defiant to set course for Earth, so that the \[terran_empire.GetName\]'s scientists and technicians can study the ship's weapons and other useful technologies, in hope that they can be replicated and used against the Rebellion.

However, some of the crew are not happy that they are blindly following the orders of the Admiralty at Imperial Starfleet Command. They believe that the Defiant should be taken straight to the frontlines and wipe the Rebellion out.

Also, the crew have been looking in the ship's computer database and learning that in the universe that the Defiant comes from, Earth didn't form an Empire but instead formed a Federation where all races are equal. Some of the alien crew members have been overheard murmuring about what could have been in this universe, had they not been conquered and enslaved by the \[terran_empire.GetName\].

## Options (1)

1. We need this technology!

## Option 1 of 1: We need this technology!

Button text key: `STH_MirrorUniverse_event.18.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **30:**
      - **The owner:**
        - Trigger event [STH_MirrorUniverse_event.20](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) after 20 days (random delay up to 10 days)
    - **30:**
      - **The owner:**
        - Trigger event [STH_MirrorUniverse_event.30](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) after 20 days (random delay up to 10 days)
    - **40:**

### Triggers events

- [Renegade Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) (`STH_MirrorUniverse_event.20`)
- [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`)

## Triggered By (1)

Events that fire this event:

- [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`) - via option 1 "Set a course for \[Root.Owner.Capital.GetName\]."

## Triggers (2)

Events this event fires:

- [Renegade Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.20.md) (`STH_MirrorUniverse_event.20`) - from option 1
- [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Dented Morale](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.18.md) (`STH_MirrorUniverse_event.18`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
