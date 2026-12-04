# Iconian Gateway

- **Type:** Event
- **ID:** `sth_iconian_crisis.26`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.26](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.26)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Iconian Gateway (text key `sth_iconian_dig_site.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

\[Leader.GetName\] has managed to uncover what is known as an 'Iconian gateway', a large arch like structure capable of transportation across the entire galaxy.

Physically the gateway appears literally as a 'door' through which was the destination. According to the data recovered, the gateway network used to span the galaxy and allowed the Iconians to travel throughout the galaxy without the use of starships and was the primary means through which they controlled their vast empire, earning them a reputation among their primitive subject peoples as 'Demons of Air and Darkness'.

\[Leader.GetName\] reports that further study of the gateway should now be possible and, when we understand the technology better, a site could be constructed on this planet to utilise the gateway itself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Begin work.

## Option 1 of 1: Begin work.

Button text key: `sth_iconian_crisis.19.a`

### Effects

- **The leader:**
  - +100 Add Experience
- **The owner:**
  - Small Artifact Reward: **yes**
  - Medium Scaling Unity Reward: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - **Not:** Global flag *"iconian_investigation_01"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_01"*
    - **The owner:**
      - Set country flag *"iconian_investigation_01"*
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_02"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_02"*
    - **The owner:**
      - Set country flag *"iconian_investigation_02"*
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_03"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_03"*
    - **The owner:**
      - Set country flag *"iconian_investigation_03"*
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_04"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_04"*
    - **The owner:**
      - Set country flag *"iconian_investigation_04"*
  - **Otherwise, if:**
    - **Not:** Global flag *"iconian_investigation_05"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_05"*
    - **The owner:**
      - Set country flag *"iconian_investigation_05"*
  - **If the following is true:**
    - Global flag *"iconian_investigation_next_stage"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_05"*
    - **The owner:**
      - Set country flag *"iconian_investigation_05"*
    - **Pick a random country:**
      - **Where:**
        - Country flag *"iconian_crisis_starting_country"* is set
      - Trigger event [sth_iconian_crisis.30](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) after 10 days (random delay up to 5 days)

### Triggers events

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)

### Flags set

`iconian_investigation_01`, `iconian_investigation_02`, `iconian_investigation_03`, `iconian_investigation_04`, `iconian_investigation_05`

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.14.md) (`sth_iconian_crisis.14`)
- depth 1: [`sth_iconian_crisis.30`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.30.md)
- depth 2: [Concerning Activity at Iconian Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.32.md) (`sth_iconian_crisis.32`)
- depth 2: [Signal vanishes without a trace](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.18.md) (`sth_iconian_crisis.18`)
- depth 2: [An Iconian Site!](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.21.md) (`sth_iconian_crisis.21`)
- depth 2: [Iconian Gateway](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.26.md) (`sth_iconian_crisis.26`) <- **this event**
- depth 2: [`sth_iconian_crisis.27`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.27.md)

## Flags set by this event

`iconian_investigation_01`, `iconian_investigation_02`, `iconian_investigation_03`, `iconian_investigation_04`, `iconian_investigation_05`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
