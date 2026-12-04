# \[From.From.GetName\] Suspected of Mapping Genome

- **Type:** Event
- **ID:** `diplomatic.12`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.12](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.From.GetName\] Suspected of Mapping Genome (text key `diplomatic.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `GFX_evt_genetic_modification` ([image](https://www.stnewhorizons.org/pictures/genetic_modification.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Being on our guard against xeno threats has been a priority since we first left \[Root.GetHomeWorldName\]. The \[From.From.GetAdj\] science ships sneaking around our territory have not gone unnoticed, but up until now, they have been assumed to be peacefully examining planets. However, a recent theory has cast doubt on this.

The \[From.From.GetSpeciesName\] are known to utilize genome mapping in their medical research. What if they are mapping the genomes of unsuspecting \[Root.GetSpeciesNamePlural\] with the intention of finding our weaknesses? Although no certain evidence has surfaced, the theory has led to calls for closing our borders to the \[From.From.GetName\] to prevent any possible plans from succeeding.

## Options (3)

1. We cannot risk future enemies gaining this data! Close the borders.
2. We are not going to base foreign policy on conspiracy theories.
3. We must start a project to map their genome in retaliation.

## Option 1 of 3: We cannot risk future enemies gaining this data! Close the borders.

Button text key: `diplomatic.12.a`

### Effects

- **Set Closed Borders:**
  - Who: FROMFROM
  - Status: **yes**
- Apply opinion modifier *"encroaching_scientists"* towards FROMFROM
- **FROMFROM:**
  - Trigger event [diplomatic.13](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) after 7 days

### Triggers events

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)

## Option 2 of 3: We are not going to base foreign policy on conspiracy theories.

Button text key: `diplomatic.12.b`

### Effects

- Small Fixed Influence Cost: **yes**

## Option 3 of 3: We must start a project to map their genome in retaliation.

Button text key: `diplomatic.12.c`

### Shows if

The option is only shown if:

- Has researched **Genome Mapping**
- **FROMFROM:**
  - **The capital planet:**
    - **The star system:**
      - Has Access Fleet: ROOT

### Effects

- **Enable special project:**
  - Name: Retaliatory Genome Mapping
  - Location: FROMFROM.Capital Scope
  - Owner: Root
- Tiny Fixed Influence Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`) <- **this event**
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
