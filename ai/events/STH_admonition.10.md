# STH_admonition.10

- **Type:** Event
- **ID:** `STH_admonition.10`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.10](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_zhat_vash_scientist_cooldown"* is set
- Country flag *"romulan_star_empire"* is set AND Country flag *"romulan_zhat_vash_active"* is set AND Has Edict: Edict Zhat Vash
- **For any owned leader where:**
  - Has trait **Custom AI Assistant**
  - Has trait **Sapient AI Assistant**
  - Has trait **Expertise: Synthetics**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Has communications with Target "romulan star empire"
    - **For any owned leader where:**
      - Has trait **Expertise: Synthetics**
  - Set country flag *"zhat_vash_sci_target_country"*
  - Remember this as target *"zhat_vash_sci_target_country"*
  - **Target "romulan star empire":**
    - Trigger event [STH_admonition.11](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) after 30 days (random delay up to 10 days)
- **Pick a random owned leader:**
  - **Where:**
    - Has trait **Custom AI Assistant**
    - Has trait **Sapient AI Assistant**
    - Has trait **Expertise: Synthetics**
    - **Not:** Has trait **Zhat Vash Operative**
  - Set leader flag *"zhat_vash_sci_target_leader"*
  - Remember this as target *"zhat_vash_sci_target_leader"*
  - **The owner:**
    - Trigger event [STH_admonition.20](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) after 60 days (random delay up to 30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`) - from the event's own effects (not a specific option)
- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md) <- **this event**

## Flags set by this event

`zhat_vash_sci_target_country`, `zhat_vash_sci_target_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
