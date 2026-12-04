# Alien Ruins

- **Type:** Event
- **ID:** `STH_minor_anomaly.100`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.100](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Alien Ruins (text key `STH_minor_anomaly.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_changelingObelisk` ([image](https://www.stnewhorizons.org/pictures/changelingObelisk.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The crew of the \[Root.GetFleetName\] are pleasantly surprised to discover what appears to have been an ancient Founder outpost, predating the formation of the Dominion.

Records of this period are limited as a result of early Founder-Solid conflict, but a directive is in place to compel the investigation of any ruins found dating to the period.

## Description variant 2 of 3

On surveying the alien ruins on \[From.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and \[Root.Leader.GetHerHis\] away team are able to establish that the structures are at least ten thousand years old.

The survey will take several days to complete, but already the results are fascinating, hinting at a possible connection to Dominion design aesthetic.

## Description variant 3 of 3

On surveying the alien ruins on \[From.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and \[Root.Leader.GetHerHis\] away team are able to establish that the structures are at least ten thousand years old.

The survey will take several days to complete, but already the results are fascinating.

## Options (1)

1. Continue the survey.

## Option 1 of 1: Continue the survey.

Button text key: `STH_minor_anomaly.100.a`

### Effects

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 1.25`
      - **The leader:**
        - +2 Has Total Skill
    - **Modifier:**
      - `factor = 1.5`
      - **The leader:**
        - +3 Has Total Skill
    - **Modifier:**
      - `factor = 1.75`
      - **The leader:**
        - +4 Has Total Skill
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Has Total Skill: at least 5
    - Trigger event [STH_minor_anomaly.101](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) after 2 days
  - **10:**
    - **Modifier:**
      - `factor = 1.1`
      - **The leader:**
        - +2 Has Total Skill
    - **Modifier:**
      - `factor = 1.2`
      - **The leader:**
        - +3 Has Total Skill
    - **Modifier:**
      - `factor = 1.3`
      - **The leader:**
        - +4 Has Total Skill
    - **Modifier:**
      - `factor = 1.4`
      - **The leader:**
        - Has Total Skill: at least 5
    - Trigger event [STH_minor_anomaly.102](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) after 2 days
  - **10:**
    - Trigger event [STH_minor_anomaly.103](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) after 2 days

### Triggers events

- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`)
- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`)
- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`)

## Triggers (3)

Events this event fires:

- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`) - from option 1
- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`) - from option 1
- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`) <- **this event**
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`)
- depth 1: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
