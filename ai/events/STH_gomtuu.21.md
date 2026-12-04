# \[gomtuu_leader.GetName\] & Gomtuu depart together

- **Type:** Event
- **ID:** `STH_gomtuu.21`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.21](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** \[gomtuu_leader.GetName\] & Gomtuu depart together (text key `STH_gomtuu.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:gomtuuLocation`
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

As \[gomtuu_leader.GetName\] transports onboard Gomtuu, our former leader appears on the viewscreen confident in the choice made. They explain that this is the start of a new voyage for the pair of them and with new worlds to explore they are eager to start this new journey.

\[gomtuu_leader.GetName\] explains that Gomtuu would like to leave a final gift to say thank you for reminding them of what life has to offer. They bid us farewell and in a flash both are gone.

## Options (1)

1. Good luck \[gomtuu_leader.GetName\].

## Option 1 of 1: Good luck \[gomtuu_leader.GetName\].

Button text key: `STH_gomtuu.21.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"gomtuu_leader"* is set
    - Exile leader as: gomtuu_leader_departed
    - **Kill leader:**
      - Show Notification: **yes**
- **If the following is true:**
  - **The owner:**
    - Has researched **Gagarin Genetic Enhancements**
- **Then do:**
  - **Give Technology:**
    - Tech: Gagarin Genetic Enhancements
- **Otherwise:**
  - **The owner:**
    - Colossal Fixed Engineering Reward: **yes**
- **Target "gomtuu fleet":**
  - Trigger event [STH_gomtuu.100](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) after 7 days

### Triggers events

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md)

## Triggered By (1)

Events that fire this event:

- [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`) - via option 3 "\[gomtuu_leader.GetName\] can join you."

## Triggers (1)

Events this event fires:

- [`STH_gomtuu.100`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.100.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_gomtuu.7`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.7.md)
- depth 1: [Tin Man found safe](https://www.stnewhorizons.org/ai/events/STH_gomtuu.8.md) (`STH_gomtuu.8`)
- depth 2: [Gomtuu seeks revenge](https://www.stnewhorizons.org/ai/events/STH_gomtuu.19.md) (`STH_gomtuu.19`)
- depth 3: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.17.md) (`STH_gomtuu.17`)
- depth 4: [Gomtuu reaches out once more](https://www.stnewhorizons.org/ai/events/STH_gomtuu.18.md) (`STH_gomtuu.18`)
- depth 5: [\[gomtuu_leader.GetName\] & Gomtuu depart together](https://www.stnewhorizons.org/ai/events/STH_gomtuu.21.md) (`STH_gomtuu.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
