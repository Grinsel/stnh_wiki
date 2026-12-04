# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.72`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.72](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.72)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.72.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_3` ([image](https://www.stnewhorizons.org/pictures/spaceSeed3.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

The next morning Captain \[Root.GetLeaderName\], the First Officer, the Chief Medical Officer and the Chief Engineer all sit in the briefing room and discuss the events that have transpired thus far. The First Officer pulls up a data file that shows Khan as we have seen and a separate file from 1992 that shows the same man, named Khan Noonien Singh. Ruler of a quarter of Earth; from Asia through the Middle East. The Chief Engineer quips in that he always had a sneaking admiration for Khan. A deep discussion ensues about the merits of Khan and his rule on Earth. Finally, Captain \[Root.GetLeaderName\] has enough and intervenes in the discussion and remarks while they might admire him and be against him at the same time. The First Officer replies, 'Illogical.' Captain \[Root.GetLeaderName\] orders security to place Khan under lockdown and then heads to confront Khan.

Khan sits dressed in a red uniform and talks to the Captain. Khan remarks,

'I'm sorry Captain. I was lost in thought. My door. Locked from outside, a guard posted.'

Captain \[Root.GetLeaderName\] replies,

'Unusual treatment for Khan Noonien Singh.'

The Captain and Khan exchange words and after Khan gives an answer that Captain \[Root.GetLeaderName\] was looking for, \[leader.GetSheHe\] leaves.

Khan, upset at this turn of events, begins his unfurl his plan and goes to see Lieutenant McGivers. With her help he takes control of Engineering and cuts power to the life support and locks down the turbolifts to the bridge.

Khan contacts the bridge and demands the Captain surrenders \[leader.GetHerHis\] ship to Khan.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shipCaptain"*

## Options (1)

1. I surrender the bridge.

## Option 1 of 1: I surrender the bridge.

Button text key: `STH_space_seed_event.72.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.73](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md)

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`) - via option 1 "Troublesome."

## Triggers (1)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`) - from option 1

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
