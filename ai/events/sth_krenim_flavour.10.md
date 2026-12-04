# Year of Hell

- **Type:** Event
- **ID:** `sth_krenim_flavour.10`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.10](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Year of Hell (text key `sth_krenim_flavour.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_krenim_3` ([image](https://www.stnewhorizons.org/pictures/krenim_3.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

"Logbook of senior medical officer. Stardate 51558.6. At nineteen hundred, thirty-nine, in my capacity as chief medical officer, and in accordance with the Starfleet Medical Ordinance 121, Section A, Captain Kathryn Janeway has been formally relieved of her command of the Federation spaceship Voyager. Which did not use much. I have told the Captain my suspicion that he has been suffering from a traumatic stress syndrome for weeks. Symptoms include irritability, insomnia, obsession, and reckless behavior. She tried to justify her behavior. I asked her to stay a few days in my temporary infirmary for observation. She refused. When I reminded her that I had the authority to relieve her of her duties, she threatened to disable my program. I should point out that she apologized immediately, but the fact that she even considered this idea to keep her position is further evidence of her obvious mental exhaustion. Eventually, she confirmed my order and then refused to obey him. Although I am ashamed to sully the file of one of the strongest, bravest, and devoted officers I know, it is my duty to record this incident in my official logbook. If these events lead to an indictment, it is up to others to decide who acted appropriately by us or if the Captain's actions are sufficient for release from Starfleet."

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Add Event Chain Counter:**
    - Event Chain: Temp Probe Chain
    - Counter: Logbooks recorded
    - `amount = 1`

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Destroy Ambient Object: This
  - **The owner:**
    - **If the following is true:**
      - **Has Completed Event Chain Counter:**
        - Event Chain: Temp Probe Chain
        - Counter: Logbooks recorded
    - **Then do:**
      - Trigger event [sth_krenim_flavour.13](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md)

### Triggers events

- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

## Triggers (1)

Events this event fires:

- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`)
- depth 1: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`) <- **this event**
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `temp_probe_chain`

- **Title:** none in the data
- **Counters:** `probes_searched` (goal 5)
- **Picture:** `sth_GFX_krenim_probe`
- **Source file:** `STH_krenim_event_chains.txt`
- **Other events referring to it (11):** [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.1.md) (`sth_krenim_flavour.1`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.3.md) (`sth_krenim_flavour.3`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.4.md) (`sth_krenim_flavour.4`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.5.md) (`sth_krenim_flavour.5`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.6.md) (`sth_krenim_flavour.6`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.7.md) (`sth_krenim_flavour.7`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
