# Zhat Vash - Intelligence Report

- **Type:** Event
- **ID:** `STH_admonition.11`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.11](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - Intelligence Report (text key `STH_admonition.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_androids` ([image](https://www.stnewhorizons.org/pictures/androids.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

FOR THE EYES OF THE CONCLAVE ONLY: Our operatives have uncovered that a foreign power has produced a leader with a specialism in synthetic life, this dangerous individual could make serious advances in the field of AI and synthetic creations and bring us one step closer to the foretold destruction. We must investigate the source of this report and take action.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_zhat_vash_active"* is set

## Options (2)

1. Begin the investigation.
2. Reject the report.

## Option 1 of 2: Begin the investigation.

Button text key: `STH_admonition.11.a`

### Effects

- Set country flag *"romulan_zhat_vash_scientist_cooldown"* (1200 days)
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Enable special project:**
    - Name: Investigate scientists
    - Owner: Root
    - Location: Root.Capital Scope
- **Otherwise:**
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_admonition.13](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) after 2 days
    - **30:**
      - Trigger event [STH_admonition.12](https://www.stnewhorizons.org/ai/events/STH_admonition.12.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 60`

### Triggers events

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.12.md) (`STH_admonition.12`)
- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)

### Flags set

`romulan_zhat_vash_scientist_cooldown`

## Option 2 of 2: Reject the report.

Button text key: `STH_admonition.11.b`

### Effects

- Set country flag *"romulan_zhat_vash_scientist_cooldown"* (1200 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"zhat_vash_sci_target_country"* is set
    - Remove country flag *"zhat_vash_sci_target_country"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 40`

### Flags set

`romulan_zhat_vash_scientist_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.12.md) (`STH_admonition.12`) - from option 1
- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`) <- **this event**

## Flags set by this event

`romulan_zhat_vash_scientist_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
