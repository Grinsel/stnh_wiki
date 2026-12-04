# Alien Probe

- **Type:** Event
- **ID:** `STH_united_earth_story.14`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.14](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.14)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Alien Probe (text key `STH_united_earth_story.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_xindiProbe3` ([image](https://www.stnewhorizons.org/pictures/xindiProbe3.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Engineering teams have successfully analysed the wreckage of the Alien probe.

Certain quantum markers in the hull material indicate exposure to a class of subspace anomalies frequent to the Delphic Expanse, a turbulent region coreward.

The vessel's damaged computer core reveals almost nothing short of the name of the alien race - Xindi.

Determined to prevent further incursions into \[Root.Owner.GetName\] space, the Admiralty have proposed a mission into the Delphic Expanse to gain additional intelligence.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"xindi_crisis_wreckage_analysed"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"xindi_probe_target_country"* is set
  - Remember this as target *"xindi_probe_target_country"*

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_united_earth_story.14.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"xindi_probe_target_country"* is set
    - **If the following is true:**
      - Is player-controlled
    - **Then do:**
      - **Enable special project:**
        - Name: Select Expedition Leader
        - Location: Event Target:Xindi Probe Target Country.Capital Scope
        - Owner: Event Target:Xindi Probe Target Country
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - **Pick a random owned ship:**
        - **Where:**
          - Ship class is **Science Ship**
          - The leader exists
        - **Weights:**
          - `base = 1`
          - **Modifier:**
            - `factor = 1000`
            - Ship flag *"flag_ship_nx"* is set OR Ship flag *"flag_ship"* is set
        - **The fleet:**
          - Trigger event [STH_united_earth_story.15](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) after 15 days

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`) <- **this event**

## Flags set by this event

`xindi_crisis_wreckage_analysed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
