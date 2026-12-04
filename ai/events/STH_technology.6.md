# STH_technology.6

- **Type:** Event
- **ID:** `STH_technology.6`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.6](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Playable Borg Country: **no**
- **None of the following:**
  - Country flag *"decision_tech_specialization_weapon"* is set
  - Country flag *"decision_tech_specialization_torpedo"* is set
  - Country flag *"decision_tech_specialization_quantum_torpedo"* is set
  - Country flag *"decision_tech_specialization_polaron_torpedo"* is set
  - Country flag *"decision_tech_specialization_plasma_torp"* is set
  - Country flag *"decision_tech_specialization_polaron_beam"* is set
  - Country flag *"decision_tech_specialization_tetryon"* is set
  - Country flag *"decision_tech_specialization_phaser"* is set
  - Country flag *"decision_tech_specialization_disruptor"* is set
  - Country flag *"decision_tech_specialization_plasma_cannon"* is set
  - Country flag *"decision_tech_specialization_anti"* is set
  - Country flag *"decision_tech_phase_interlocker_spec"* is set
  - Country flag *"decision_tech_weapon_slot_size_spec"* is set
  - Country flag *"decision_tech_weapon_mod_spec"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Warp-Age Weaponry Design Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_weapon"* is set
- **Then do:**
  - Trigger event [STH_technology.1002](https://www.stnewhorizons.org/ai/events/STH_technology.1002.md) after 2 days
  - Set country flag *"decision_tech_specialization_weapon"*
- **If the following is true:**
  - Has researched **Advanced Photon Warhead Technology**
  - **Not:** Country flag *"decision_tech_specialization_torpedo"* is set
- **Then do:**
  - Trigger event [STH_technology.1014](https://www.stnewhorizons.org/ai/events/STH_technology.1014.md) after 2 days
  - Set country flag *"decision_tech_specialization_torpedo"*
- **If the following is true:**
  - Has researched **Quantum Torpedo**
  - **Not:** Country flag *"decision_tech_specialization_quantum_torpedo"* is set
- **Then do:**
  - Trigger event [STH_technology.1015](https://www.stnewhorizons.org/ai/events/STH_technology.1015.md) after 2 days
  - Set country flag *"decision_tech_specialization_quantum_torpedo"*
- **If the following is true:**
  - Has researched **Advanced Polaron Warhead Technology**
  - **Not:** Country flag *"decision_tech_specialization_polaron_torpedo"* is set
- **Then do:**
  - Trigger event [STH_technology.1016](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) after 2 days
  - Set country flag *"decision_tech_specialization_polaron_torpedo"*
- **If the following is true:**
  - Has researched **Advanced Plasma Explosive Weaponry**
  - **Not:** Country flag *"decision_tech_specialization_plasma_torp"* is set
- **Then do:**
  - Trigger event [STH_technology.1018](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) after 2 days
  - Set country flag *"decision_tech_specialization_plasma_torp"*
- **If the following is true:**
  - Has researched **Polaron Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_polaron_beam"* is set
- **Then do:**
  - Trigger event [STH_technology.1007](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) after 2 days
  - Set country flag *"decision_tech_specialization_polaron_beam"*
- **If the following is true:**
  - Has researched **Tetryonic Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_tetryon"* is set
- **Then do:**
  - Trigger event [STH_technology.1008](https://www.stnewhorizons.org/ai/events/STH_technology.1008.md) after 2 days
  - Set country flag *"decision_tech_specialization_tetryon"*
- **If the following is true:**
  - Has researched **Phaser Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_phaser"* is set
- **Then do:**
  - Trigger event [STH_technology.1003](https://www.stnewhorizons.org/ai/events/STH_technology.1003.md) after 2 days
  - Set country flag *"decision_tech_specialization_phaser"*
- **If the following is true:**
  - Has researched **Disruptor Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_disruptor"* is set
- **Then do:**
  - Trigger event [STH_technology.1004](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) after 2 days
  - Set country flag *"decision_tech_specialization_disruptor"*
- **If the following is true:**
  - Has researched **Plasma Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_plasma_cannon"* is set
- **Then do:**
  - Trigger event [STH_technology.1005](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) after 2 days
  - Set country flag *"decision_tech_specialization_plasma_cannon"*
- **If the following is true:**
  - Has researched **Antiproton Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_anti"* is set
- **Then do:**
  - Trigger event [STH_technology.1006](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) after 2 days
  - Set country flag *"decision_tech_specialization_anti"*
- **If the following is true:**
  - Has researched **Phase Interlocker Customisation**
  - **Not:** Country flag *"decision_tech_phase_interlocker_spec"* is set
- **Then do:**
  - Trigger event [STH_technology.1030](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) after 2 days
  - Set country flag *"decision_tech_phase_interlocker_spec"*
- **If the following is true:**
  - Has researched **Warp-Age Weapon Miniaturisation**
  - **Not:** Country flag *"decision_tech_weapon_slot_size_spec"* is set
- **Then do:**
  - Trigger event [STH_technology.1031](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) after 2 days
  - Set country flag *"decision_tech_weapon_slot_size_spec"*
- **If the following is true:**
  - Has researched **Warp-Age Weapon Research and Design**
  - **Not:** Country flag *"decision_tech_weapon_mod_spec"* is set
- **Then do:**
  - Trigger event [STH_technology.1032](https://www.stnewhorizons.org/ai/events/STH_technology.1032.md) after 2 days
  - Set country flag *"decision_tech_weapon_mod_spec"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (14)

Events this event fires:

- [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1002.md) (`STH_technology.1002`) - from the event's own effects (not a specific option)
- [Phaser Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1003.md) (`STH_technology.1003`) - from the event's own effects (not a specific option)
- [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`) - from the event's own effects (not a specific option)
- [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`) - from the event's own effects (not a specific option)
- [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`) - from the event's own effects (not a specific option)
- [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`) - from the event's own effects (not a specific option)
- [Tetryon Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1008.md) (`STH_technology.1008`) - from the event's own effects (not a specific option)
- [Photon Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1014.md) (`STH_technology.1014`) - from the event's own effects (not a specific option)
- [Quantum Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1015.md) (`STH_technology.1015`) - from the event's own effects (not a specific option)
- [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`) - from the event's own effects (not a specific option)
- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`) - from the event's own effects (not a specific option)
- [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`) - from the event's own effects (not a specific option)
- [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`) - from the event's own effects (not a specific option)
- [Warp-Age Weapon R&D](https://www.stnewhorizons.org/ai/events/STH_technology.1032.md) (`STH_technology.1032`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) <- **this event**
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1002.md) (`STH_technology.1002`)
- depth 1: [Phaser Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1003.md) (`STH_technology.1003`)
- depth 1: [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`)
- depth 1: [Plasma Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1005.md) (`STH_technology.1005`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`)
- depth 1: [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`)
- depth 1: [Tetryon Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1008.md) (`STH_technology.1008`)
- depth 1: [Photon Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1014.md) (`STH_technology.1014`)
- depth 1: [Quantum Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1015.md) (`STH_technology.1015`)
- depth 1: [Polaron Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1016.md) (`STH_technology.1016`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1018.md) (`STH_technology.1018`)
- depth 1: [Phase Interlock Specialization](https://www.stnewhorizons.org/ai/events/STH_technology.1030.md) (`STH_technology.1030`)
- depth 1: [Warp-Age Weapon Miniaturization](https://www.stnewhorizons.org/ai/events/STH_technology.1031.md) (`STH_technology.1031`)
- depth 1: [Warp-Age Weapon R&D](https://www.stnewhorizons.org/ai/events/STH_technology.1032.md) (`STH_technology.1032`)

## Flags set by this event

`decision_tech_phase_interlocker_spec`, `decision_tech_specialization_anti`, `decision_tech_specialization_disruptor`, `decision_tech_specialization_phaser`, `decision_tech_specialization_plasma_cannon`, `decision_tech_specialization_plasma_torp`, `decision_tech_specialization_polaron_beam`, `decision_tech_specialization_polaron_torpedo`, `decision_tech_specialization_quantum_torpedo`, `decision_tech_specialization_tetryon`, `decision_tech_specialization_torpedo`, `decision_tech_specialization_weapon`, `decision_tech_weapon_mod_spec`, `decision_tech_weapon_slot_size_spec`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
