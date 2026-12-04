# The Silent Enemy

- **Type:** Event
- **ID:** `STH_theSilentEnemy_event.15`
- **Listed in:** [Events > STH_theSilentEnemy_event](https://www.stnewhorizons.org/ai/events/groups/sth-thesilentenemy-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.15](https://www.stnewhorizons.org/events.html?namespace=STH_theSilentEnemy_event&selectedEvent=STH_theSilentEnemy_event.15)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theSilentEnemy_event` (faction: generic, category: anomaly, 17 events)
- **Title:** The Silent Enemy (text key `STH_theSilentEnemy_event.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theSilentEnemy2` ([image](https://www.stnewhorizons.org/pictures/theSilentEnemy2.webp))
- **Source file:** `STH_anomaly_theSilentEnemy.txt`

## Description

Security teams assemble throughout key sections of the ship, beam rifles in hand. The sound of the enemy's disruptor weapons ring through the corridors, while crew report their own stun settings as being ineffective.

The tactical officer moves through the \[Root.GetFleetName\] deck by deck with a team of combat veteran officers, pushing the boarders back further and further until at last they are bottled in around the main cargo bay.

Captain \[Root.GetLeaderName\] heads to the area to demand the aliens' surrender, but they either do not understand or refuse to accept.

The remaining boarders, five in total, appear to converse briefly before collectively firing their weapons at the cargo bay doors. The air in the cargo bay is pushed into space along with the remaining boarders and Captain \[Root.GetLeaderName\].

Emergency force fields are put in place around the section and the ship is secured. Engineering teams collect various pieces of discarded alien weaponry and equipment, though several items are rigged to self destruct and five technicians are killed attempting to place them in storage.

The remaining crew of the \[Root.GetFleetName\] mourns the loss of their commanding officer.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"deadLeader"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_theSilentEnemy_event.15.a`

### Effects

- **Target "deadLeader":**
  - **Kill leader:**
    - Show Notification: **no**
- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Physics Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Engineering Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Triggered By (1)

Events that fire this event:

- [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`) - via option 1 "Security teams, repel the boarders!"

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.1.md) (`STH_theSilentEnemy_event.1`)
- depth 1: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.3.md) (`STH_theSilentEnemy_event.3`)
- depth 2: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.10.md) (`STH_theSilentEnemy_event.10`)
- depth 3: [The Silent Enemy](https://www.stnewhorizons.org/ai/events/STH_theSilentEnemy_event.15.md) (`STH_theSilentEnemy_event.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
