# Disobeyed Orders

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.19`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.19](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.19)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Disobeyed Orders (text key `STH_MirrorUniverse_event.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defiant_destroy_vulcans` ([image](https://www.stnewhorizons.org/pictures/defiant_destroy_vulcans.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

\[defiant_leader.GetName\] has ordered the crew of the Defiant to set course for \[coalition_of_hope.Capital.GetName\], so that they can put down the Rebellion once and for all.

However, this was against the orders of Imperial Starfleet Command, and several of the crew who are fanatically loyal to the Admiralty have openly voiced their concerns at \[defiant_leader.GetName\]'s disobeying of direct orders.

Also, the crew have been looking in the ship's computer database and learning that in the universe that the Defiant comes from, Earth didn't form an Empire but instead formed a Federation where all races are equal. Some of the alien crew members have been overheard murmuring about what could have been in this universe, had they not been conquered and enslaved by the \[terran_empire.GetName\].

## Options (1)

1. The Rebellion will be crushed!

## Option 1 of 1: The Rebellion will be crushed!

Button text key: `STH_MirrorUniverse_event.19.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - **Randomly choose one of:**
      - **30:**
        - Trigger event [STH_MirrorUniverse_event.25](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) after 20 days (random delay up to 10 days)
      - **30:**
        - Trigger event [STH_MirrorUniverse_event.30](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) after 20 days (random delay up to 10 days)
      - **40:**

### Triggers events

- [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`)
- [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`)

## Triggered By (1)

Events that fire this event:

- [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`) - via option 2 "Set a course for \[coalition_of_hope.Capital.GetName\]."

## Triggers (2)

Events this event fires:

- [Loyalist Mutiny](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.25.md) (`STH_MirrorUniverse_event.25`) - from option 1
- [Alien Hijack](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.30.md) (`STH_MirrorUniverse_event.30`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Mirror Darkens](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.51.md) (`STH_MirrorUniverse_event.51`)
- depth 1: [Restored Faith](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.17.md) (`STH_MirrorUniverse_event.17`)
- depth 2: [Disobeyed Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.19.md) (`STH_MirrorUniverse_event.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
