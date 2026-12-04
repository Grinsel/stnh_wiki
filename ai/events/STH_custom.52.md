# STH_custom.52

- **Type:** Event
- **ID:** `STH_custom.52`
- **Listed in:** [Events > STH_custom](https://www.stnewhorizons.org/ai/events/groups/sth-custom.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.52](https://www.stnewhorizons.org/events.html?namespace=STH_custom&selectedEvent=STH_custom.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_custom` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_custom_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Any one of:**
  - Last Increased Tech: Warp-Age Weaponry Design Breakthrough
  - Last Increased Tech: Antiproton Weaponry Breakthrough
  - Last Increased Tech: Advanced Plasma Explosive Weaponry
  - Last Increased Tech: Phase Interlocker Customisation
  - Last Increased Tech: Modular Cybernetic Limbs
  - Last Increased Tech: Shielded Thoracic Assembly
  - Last Increased Tech: Light Cruiser Advanced Prototype
  - Last Increased Tech: Long-Range Explorer Advanced Prototype
  - Last Increased Tech: Multi-Mission Cruiser Advanced Prototype
  - Last Increased Tech: Ares Project
  - Last Increased Tech: Advanced Cruiser Prototype
  - Last Increased Tech: Advanced Exploration Cruiser Prototype
  - Last Increased Tech: Advanced Heavy Escort Prototype
  - Last Increased Tech: Holodeck
  - Last Increased Tech: Advanced Interceptor Prototype
  - Last Increased Tech: Advanced Warbird Prototype
  - Last Increased Tech: Advanced Starbird Prototype
  - Last Increased Tech: The D'Deridex Project
  - Last Increased Tech: The D5 Project
  - Last Increased Tech: Advanced Raider Prototype
  - Last Increased Tech: Advanced Battlecruiser Prototype
  - Last Increased Tech: Advanced Warship Prototype
  - Last Increased Tech: Advanced Photon Warhead Technology
  - Last Increased Tech: Quantum Torpedo
  - Last Increased Tech: Advanced Polaron Warhead Technology
  - Last Increased Tech: Polaron Weaponry Breakthrough
  - Last Increased Tech: Tetryonic Weaponry Breakthrough
  - Last Increased Tech: Phaser Weaponry Breakthrough
  - Last Increased Tech: Disruptor Weaponry Breakthrough
  - Last Increased Tech: Plasma Weaponry Breakthrough
  - Last Increased Tech: Warp-Age Weapon Miniaturisation
  - Last Increased Tech: Warp-Age Weapon Research and Design
  - Last Increased Tech: Starship Class Specialisation Program
  - Last Increased Tech: Next-Level Cruiser Prototype
  - Last Increased Tech: Next-Level Battlecruiser Prototype
  - Last Increased Tech: Next-Level Battleship Prototype
  - Last Increased Tech: Next-Level Heavy Raider Prototype
  - Last Increased Tech: Warp Engine Technology Breakthrough
  - Last Increased Tech: Shield Technology Breakthrough
  - Last Increased Tech: Breakthrough in Advanced Materials
  - Last Increased Tech: Breakthrough in Propulsion Design
  - Last Increased Tech: Transorbital Fighter Craft
  - Last Increased Tech: Miniaturised Warp Core
  - Last Increased Tech: Deep-Space Ready Fighter Craft
  - Last Increased Tech: Dedicated Fighter Wing
  - Last Increased Tech: Advanced Warhead Technologies

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_custom_three_month_tech_check_done"* is set
- **Then do:**
  - Remove country flag *"sth_custom_three_month_tech_check_done"*
- Trigger event [STH_custom.51](https://www.stnewhorizons.org/ai/events/STH_custom.51.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggers (1)

Events this event fires:

- [`STH_custom.51`](https://www.stnewhorizons.org/ai/events/STH_custom.51.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_custom.50`](https://www.stnewhorizons.org/ai/events/STH_custom.50.md)
- depth 1: [`STH_custom.51`](https://www.stnewhorizons.org/ai/events/STH_custom.51.md)
- depth 2: [`STH_custom.52`](https://www.stnewhorizons.org/ai/events/STH_custom.52.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
