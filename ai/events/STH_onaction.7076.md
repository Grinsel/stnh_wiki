# STH_onaction.7076

- **Type:** Event
- **ID:** `STH_onaction.7076`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7076](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.7076)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Active Tradition: Cardassian Institutes of Higher Education
- **Then do:**
  - Set country flag *"sth_job_bonus_order_4"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_order_4"*
- **If the following is true:**
  - Has Active Tradition: Embassy Protocols
- **Then do:**
  - Set country flag *"sth_job_bonus_federation_5"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_federation_5"*
- **If the following is true:**
  - Has Active Tradition: Imperial Bureaucracy
- **Then do:**
  - Set country flag *"sth_job_bonus_cunning_4"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_cunning_4"*
- **If the following is true:**
  - Has Active Tradition: Profit in the Wind
- **Then do:**
  - Set country flag *"sth_job_bonus_greed_4"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_greed_4"*
- **If the following is true:**
  - Has Active Tradition: Honourable Victory
- **Then do:**
  - Set country flag *"sth_job_bonus_honour_5"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_honour_5"*
- **If the following is true:**
  - Has Active Tradition: Vassal Acculturation
- **Then do:**
  - Set country flag *"sth_job_bonus_domination_judgment_corps"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_domination_judgment_corps"*
- **If the following is true:**
  - Has Active Tradition: Building Construction Automation
- **Then do:**
  - Set country flag *"sth_job_bonus_automation_2"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_automation_2"*
- **If the following is true:**
  - Has Active Tradition: The Artisan
- **Then do:**
  - Set country flag *"sth_job_bonus_holographic_2"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_holographic_2"*
- **If the following is true:**
  - Has Active Tradition: Activate CMH
- **Then do:**
  - Set country flag *"sth_job_bonus_holographic_4"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_holographic_4"*
- **If the following is true:**
  - Has Active Tradition: Infiltration Agents
- **Then do:**
  - Set country flag *"sth_job_bonus_section_31_infiltration_agents"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_section_31_infiltration_agents"*
- **If the following is true:**
  - Has Active Tradition: The Link Traditions Finished
- **Then do:**
  - Set country flag *"sth_job_bonus_the_link_finish"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_the_link_finish"*
- **If the following is true:**
  - Has Active Tradition: Founder's Will
- **Then do:**
  - Set country flag *"sth_job_bonus_victory_3"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_victory_3"*
- **If the following is true:**
  - Has Active Tradition: The strong survive
- **Then do:**
  - Set country flag *"sth_job_bonus_strength_undine_2"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_strength_undine_2"*
- **If the following is true:**
  - Has Active Tradition: The Might of the Vanguard
- **Then do:**
  - Set country flag *"sth_job_bonus_adaptability_undine_5"*
- **Otherwise:**
  - Remove country flag *"sth_job_bonus_adaptability_undine_5"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`
- `on_tradition_picked`
- `on_yearly_pulse_country`

## Flags set by this event

`sth_job_bonus_adaptability_undine_5`, `sth_job_bonus_automation_2`, `sth_job_bonus_cunning_4`, `sth_job_bonus_domination_judgment_corps`, `sth_job_bonus_federation_5`, `sth_job_bonus_greed_4`, `sth_job_bonus_holographic_2`, `sth_job_bonus_holographic_4`, `sth_job_bonus_honour_5`, `sth_job_bonus_order_4`, `sth_job_bonus_section_31_infiltration_agents`, `sth_job_bonus_strength_undine_2`, `sth_job_bonus_the_link_finish`, `sth_job_bonus_victory_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
