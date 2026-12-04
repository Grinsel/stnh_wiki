# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.8`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy1` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy1.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

The \[Root.GetFleetName\]'s communication officer repeats an all frequencies hail to the alien vessel. The bridge crew awaits response in tense silence, with only the hum of the ship's engines in the background.

An alert chimes. The aliens have returned the hail.

A strange, almost fungal form appears on the viewscreen and a series of clicks low moans are heard through the communications system.

'I'm Captain \[Root.GetLeaderName\] of the \[Root.GetFleetName\]', the Captain begins before detailing the ship's mission in this system. With every new sound from the alien the \[Root.GetFleetName\]'s universal translator system starts to construct a model of its language until at last broken phrases are overlaid, followed by full sentences.

A dialogue is begun. The alien describes itself as 'Elachi' and says it is on a mission for its overlord that it cannot fail. Its orders were not to interfere with other species, but our hails piqued its curiosity.

Ten minutes of conversation later, it announces it is time for it to depart and regrets how unlikely it is to ever meet with Captain \[Root.GetLeaderName\] again. The xenology department eagerly looks forward to reviewing the data gathered during this encounter.

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_theSilentEnemy_event.8.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 24`
    - `min = 500`
    - `max = 1000000`

## Triggered By (3)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.4.md) (`STH_theSilentEnemy_event.4`) - via option 1 "Hail them."
- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.7.md) (`STH_theSilentEnemy_event.7`) - via option 1 "Hail them."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.8.md) (`STH_theSilentEnemy_event.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
