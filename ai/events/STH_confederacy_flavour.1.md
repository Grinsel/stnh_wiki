# STH_confederacy_flavour.1

- **Type:** Event
- **ID:** `STH_confederacy_flavour.1`
- **Listed in:** [Events > STH_confederacy_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-confederacy-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_confederacy_flavour&selectedEvent=STH_confederacy_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_confederacy_flavour&selectedEvent=STH_confederacy_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_confederacy_flavour` (faction: generic, category: misc, 7 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_confederation_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"confederacy_of_earth"* is set
- **FROM:**
  - **Any one of:**
    - Country flag *"the_borg_collective"* is set
    - Country flag *"klingon_empire"* is set
    - Is a Vulcan story empire
    - Country flag *"saurian_league"* is set
    - Country flag *"ferengi_alliance"* is set
    - Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Has Relic: A superior Trophy
  - **FROM:**
    - Country flag *"cardassian_union"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.2](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.2.md) after 2 days
- **If the following is true:**
  - **Not:** Has Relic: A trophy from defeating the Klingons
  - **FROM:**
    - Country flag *"klingon_empire"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.3](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.3.md) after 2 days
- **If the following is true:**
  - **Not:** Has Relic: A prize worth more than Latinum
  - **FROM:**
    - Country flag *"ferengi_alliance"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.4](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.4.md) after 2 days
- **If the following is true:**
  - **Not:** Has Relic: A memento from defeating the Vulcans
  - **FROM:**
    - Is a Vulcan story empire
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.5](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.5.md) after 2 days
- **If the following is true:**
  - **Not:** Has Relic: Perhaps Resistance is not so futile
  - **FROM:**
    - Country flag *"the_borg_collective"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.6](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.6.md) after 2 days
- **If the following is true:**
  - **Not:** Has Relic: Better than Saurian Brandy
  - **FROM:**
    - Country flag *"saurian_league"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Trigger event [STH_confederacy_flavour.7](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.7.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (6)

Events this event fires:

- [The spoils of war](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.2.md) (`STH_confederacy_flavour.2`) - from the event's own effects (not a specific option)
- [A good day to die](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.3.md) (`STH_confederacy_flavour.3`) - from the event's own effects (not a specific option)
- [The Rules of Battle](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.4.md) (`STH_confederacy_flavour.4`) - from the event's own effects (not a specific option)
- [Live long and prosper?](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.5.md) (`STH_confederacy_flavour.5`) - from the event's own effects (not a specific option)
- [Resistance is not so futile after all](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.6.md) (`STH_confederacy_flavour.6`) - from the event's own effects (not a specific option)
- [Basking in our glory](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.7.md) (`STH_confederacy_flavour.7`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_confederacy_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_confederacy_flavour.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
