# We have been betrayed!

- **Type:** Event
- **ID:** `STH_war.50`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.50](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** We have been betrayed! (text key `STH_war.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_defectorRomulan` ([image](https://www.stnewhorizons.org/pictures/defectorRomulan.webp))
- **Source file:** `STH_war_events.txt`

## Description

The defector has betrayed us, we received a coded message from a band of pirates giving away our location, before we could stop them they had stolen a shuttle and left for the pirate fleet. It appears that betrayed is in their nature. We can only hope they have not caused too much damage.

## Options (1)

1. We have been betrayed!

## Option 1 of 1: We have been betrayed!

Button text key: `STH_war.50.a`

### Effects

- Clear Global Event Target: Defector Species
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - *Log: "sth_war.51 - ship blow up"*
      - Trigger event [STH_war.51](https://www.stnewhorizons.org/ai/events/STH_war.51.md) after 2 days
    - **33:**
      - *Log: "sth_war.52 - leader kill"*
      - Trigger event [STH_war.52](https://www.stnewhorizons.org/ai/events/STH_war.52.md) after 2 days
    - **33:**
      - *Log: "sth_war.53 - fleet"*
      - Trigger event [STH_war.53](https://www.stnewhorizons.org/ai/events/STH_war.53.md) after 2 days

### Triggers events

- [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

## Triggered By (1)

Events that fire this event:

- [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`) - via option 3 "We saved you, now you will join us!", option 4 "Fine, we will pay your demands."

## Triggers (3)

Events this event fires:

- [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`) - from option 1
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`) - from option 1
- [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.44.md) (`STH_war.44`)
- depth 1: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.46.md) (`STH_war.46`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.48.md) (`STH_war.48`)
- depth 2: [Defector operation successfully completed](https://www.stnewhorizons.org/ai/events/STH_war.49.md) (`STH_war.49`)
- depth 3: [Mission Complete](https://www.stnewhorizons.org/ai/events/STH_war.54.md) (`STH_war.54`)
- depth 3: [Defector wishes to talk to us](https://www.stnewhorizons.org/ai/events/STH_war.47.md) (`STH_war.47`)
- depth 4: [Defector successfully retrieved](https://www.stnewhorizons.org/ai/events/STH_war.45.md) (`STH_war.45`)
- depth 4: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.50.md) (`STH_war.50`) <- **this event**
- depth 5: [The ship has been sabotaged](https://www.stnewhorizons.org/ai/events/STH_war.51.md) (`STH_war.51`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.52.md) (`STH_war.52`)
- depth 5: [We have been betrayed!](https://www.stnewhorizons.org/ai/events/STH_war.53.md) (`STH_war.53`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
