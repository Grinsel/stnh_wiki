# The NX Project

- **Type:** Event
- **ID:** `STH_hero_ship.50`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.50](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** The NX Project (text key `STH_hero_ship.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nxAlpha` ([image](https://www.stnewhorizons.org/pictures/nxAlpha.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The NX Project, the \[Root.GetName\]'s ambitious plan to create a Warp V vessel, is still struggling. The original vision of Zefram Cochrane, which began in 2119 with the foundation of the new Faster-Than-Light research complex in Bozeman, Montana, is now several decades old, and yet most of Humanity's ships still crawl between the stars at Warp II.

Admiral Maxwell Forrest stares with distaste at the Vulcan Ambassador Soval. Earlier today he was elated with the news of the successful launch of the earliest prototype of the NX project. Now it seems his day was becoming worse.

'With all due respect Ambassador, \[Root.Capital.GetName\] has a fleet now. Our Warp IV engine was recently installed on the USS Franklin and -' the Admiral began, before being cut off.

'It was less than a decade ago when your Commander Robinson almost lost his life because of this reckless pursuit, Admiral. We simply advise caution' Soval intoned. 'We still feel the NX project should be suspended. Not forever. Just for a few more years'.

'I will pass your suggestion to \[Root.GetRulerTitle\] \[Root.GetRulerName\].'

## Description variant 2 of 2

When Zefram Cochrane and Henry Archer set about making the dream of Adam Soong come true, this dream had been reaffirmed a few years earlier when Cochrane and his General Sloane, gave her life, to fend off the attempted Vulcan invasion. Both knew that the only way for humankind to end up on top was to build a superior fleet. The construction of the new Soong Warp Complex had a single goal to build a vessel to push Earth's interests out into the stars and establish a dominance the lasts for centuries.

## Trigger Conditions

The event can only fire if:

- Has Tng Era Scenario: **no**
- Has Tng Era Mirror Scenario: **no**
- **None of these:**
  - Country flag *"builtNX"* is set
  - Country flag *"xindi_crisis_started"* is set
  - **For any owned ship where:**
    - Ship flag *"nx_01"* is set
- Country flag *"united_earth"* is set OR Country flag *"confederacy_of_earth"* is set

## Options (1)

1. Proceed with the NX Project.

## Option 1 of 1: Proceed with the NX Project.

Button text key: `STH_hero_ship.50.a`

### Effects

- Trigger event [STH_hero_ship.51](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) after 250 days (random delay up to 45 days)

### Triggers events

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`)

## Triggered By (1)

Events that fire this event:

- [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md)
- depth 1: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`) <- **this event**
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`)
- depth 3: [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`)
- depth 4: [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)
- depth 4: [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
