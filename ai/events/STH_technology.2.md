# STH_technology.2

- **Type:** Event
- **ID:** `STH_technology.2`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2)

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

- Is Playable Borg Country: **yes**
- **None of the following:**
  - Country flag *"decision_tech_specialization_weapon"* is set
  - Country flag *"decision_tech_specialization_anti"* is set
  - Country flag *"decision_tech_specialization_plasma_torp"* is set
  - Country flag *"decision_tech_phase_interlocker_spec"* is set
  - Country flag *"decision_tech_society_statecraft_1765"* is set
  - Country flag *"decision_tech_society_statecraft_989"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has researched **Warp-Age Weaponry Design Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_weapon"* is set
- **Then do:**
  - Trigger event [STH_technology.1023](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) after 2 days
  - Set country flag *"decision_tech_specialization_weapon"*
- **If the following is true:**
  - Has researched **Antiproton Weaponry Breakthrough**
  - **Not:** Country flag *"decision_tech_specialization_anti"* is set
- **Then do:**
  - Trigger event [STH_technology.1021](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) after 2 days
  - Set country flag *"decision_tech_specialization_anti"*
- **If the following is true:**
  - Has researched **Advanced Plasma Explosive Weaponry**
  - **Not:** Country flag *"decision_tech_specialization_plasma_torp"* is set
- **Then do:**
  - Trigger event [STH_technology.1022](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) after 2 days
  - Set country flag *"decision_tech_specialization_plasma_torp"*
- **If the following is true:**
  - Has researched **Phase Interlocker Customisation**
  - **Not:** Country flag *"decision_tech_phase_interlocker_spec"* is set
- **Then do:**
  - Trigger event [STH_technology.1022](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) after 2 days
  - Set country flag *"decision_tech_phase_interlocker_spec"*
- **If the following is true:**
  - Is Tng Era: **no**
  - Has researched **Modular Cybernetic Limbs**
  - **Not:** Country flag *"decision_tech_society_statecraft_1765"* is set
- **Then do:**
  - Trigger event [STH_borg_story.200](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md)
  - Set country flag *"decision_tech_society_statecraft_1765"*
- **If the following is true:**
  - Is Tng Era: **yes**
  - Has researched **Modular Cybernetic Limbs**
  - **Not:** Country flag *"decision_tech_society_statecraft_1765"* is set
- **Then do:**
  - Trigger event [STH_borg_story.200](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) after 750 days (random delay up to 120 days)
  - Set country flag *"decision_tech_society_statecraft_1765"*
- **If the following is true:**
  - Has researched **Shielded Thoracic Assembly**
  - **Not:** Country flag *"decision_tech_society_statecraft_989"* is set
- **Then do:**
  - Trigger event [STH_borg_story.250](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) after 15 days (random delay up to 120 days)
  - Set country flag *"decision_tech_society_statecraft_989"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Triggers (5)

Events this event fires:

- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`) - from the event's own effects (not a specific option)
- [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`) - from the event's own effects (not a specific option)
- [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`) - from the event's own effects (not a specific option)
- [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`) - from the event's own effects (not a specific option)
- [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md) <- **this event**
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md)

## Flags set by this event

`decision_tech_phase_interlocker_spec`, `decision_tech_society_statecraft_1765`, `decision_tech_society_statecraft_989`, `decision_tech_specialization_anti`, `decision_tech_specialization_plasma_torp`, `decision_tech_specialization_weapon`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
