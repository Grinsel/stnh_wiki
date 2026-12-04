# The NX Project

- **Type:** Event
- **ID:** `STH_hero_ship.51`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.51](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** The NX Project (text key `STH_hero_ship.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nxBeta` ([image](https://www.stnewhorizons.org/pictures/nxBeta.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

It has been a long road. Two years after the successful test flight of the NX-Zeta \[Root.Capital.GetName\] is celebrating laying the keel for the very first Warp V vessel - Starfleet's first true flagship, the NX Light Cruiser Class, Enterprise.

But while technology has progressed at a breakneck speed, realising the dreams of scientists such as Archer, Tasaki, and Cochrane, the Vulcans continue to warn Humanity that it is not ready for the perils that face them in deep space.

Their political pressure can be felt throughout the industrial sector on Earth. The Project's resources are quickly dwindling, and many employees of the Warp Five Complex have been reassigned to different projects.

While the Enterprise hull floats proudly in Space Dock, in truth it is but an empty shell. Analysts and military strategists are forced to admit they cannot estimate when this ambitious project will be completed. The success of the project is vital: the Enterprise is more than a testbed for the latest experimental propulsion and weapon technologies, but a symbol of the hopes and dreams of Humanity.

## Description variant 2 of 2

Earth's mighty ship of war, the World Razer, named for the warship Lord Soong used to conquer the Northern Hemisphere, lies 95% complete in the space dock. Human kinds dream so close to completion but held back by political pressure and a shortage of funds after the resources pirated from the Kzinti raids run dry.

Henry Archer makes one final push to give the World Razer the final push it needs to fly and bring terror to the galaxy.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"builtNX"* is set
  - Country flag *"xindi_crisis_started"* is set
  - **For any owned ship where:**
    - Ship flag *"nx_01"* is set

## Options (4)

1. Accelerate the project.
2. Accelerate the project.
3. Accelerate the project.
4. Continue at current pace.

## Option 1 of 4: Accelerate the project.

Button text key: `STH_hero_ship.51.a`

### Requires

The option can only be picked if:

- Has Alloys: Amount: at least 100
- Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Is player-controlled
- Country flag *"united_earth"* is set

### Effects

- Small Fixed Alloys Cost: **yes**
- Small Fixed Unity Cost: **yes**
- **Enable special project:**
  - Name: A New Enterprise
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 4: Accelerate the project.

Button text key: `STH_hero_ship.51.a`

### Requires

The option can only be picked if:

- Has Alloys: Amount: at least 100
- Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Is player-controlled
- Country flag *"confederacy_of_earth"* is set

### Effects

- Small Fixed Alloys Cost: **yes**
- Small Fixed Unity Cost: **yes**
- **Enable special project:**
  - Name: The World Razer
  - Owner: Root
  - Location: Root.Capital Scope

## Option 3 of 4: Accelerate the project.

Button text key: `STH_hero_ship.51.a`

### Requires

The option can only be picked if:

- Has Alloys: Amount: at least 100
- Has Unity: Amount: at least 50

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Small Fixed Alloys Cost: **yes**
- Small Fixed Unity Cost: **yes**
- **Add Tech Progress:**
  - Tech: Starfleet Design Principles
  - +0.05 Progress
- **Create a new fleet:**
  - Name: Enterprise
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - Set fleet flag *"flag_ship"*
    - Set fleet flag *"flag_ship_nx"*
    - **Create a new ship:**
      - Name: Enterprise
      - Design: NX-01
      - Graphical Culture: In Federation
      - Prefix: **yes**
      - **Effect:**
        - Set ship flag *"hero_ship"*
        - Set ship flag *"nx_01"*
        - Set ship flag *"preset_reg"*
        - Apply modifier **"Hero Vessel"**
        - Remember this as target *"nx_01"*
        - Rename to **"Enterprise NX-01"**
        - **The fleet:**
          - Rename to **"Enterprise NX-01"**
        - **The root scope -> The owner:**
          - Set variable *"shipLetterTemp"* = 0
          - Set variable *"shipRegistryTemp"* = 0
          - Set country flag *"builtNX"*
    - **Set Location:**
      - **Target:** root.capital_scope
      - +50 Distance
      - Angle:
- Trigger event [STH_hero_ship.200](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) after 2 days
- Remove country flag *"drydock_fed_hero_ship_nx"*

### Triggers events

- [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`)

### Flags set

`builtNX`, `flag_ship`, `flag_ship_nx`, `hero_ship`, `nx_01`, `preset_reg`

## Option 4 of 4: Continue at current pace.

Button text key: `STH_hero_ship.51.b`

### Shows if

The option is only shown if:

- Is player-controlled
- Country flag *"united_earth"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_hero_ship.52](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) after 1080 days (random delay up to 90 days)

### Triggers events

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`)

## Triggered By (1)

Events that fire this event:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`) - via option 1 "Proceed with the NX Project."

## Triggers (2)

Events this event fires:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`) - from option 4
- [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`) - from option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.49`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.49.md)
- depth 1: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.50.md) (`STH_hero_ship.50`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.51.md) (`STH_hero_ship.51`) <- **this event**
- depth 3: [Getting from there to here](https://www.stnewhorizons.org/ai/events/STH_hero_ship.200.md) (`STH_hero_ship.200`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_hero_ship.52.md) (`STH_hero_ship.52`)
- depth 4: [`STH_hero_ship.201`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.201.md)
- depth 4: [`STH_hero_ship.202`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.202.md)

## Flags set by this event

`builtNX`, `flag_ship`, `flag_ship_nx`, `hero_ship`, `nx_01`, `preset_reg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
