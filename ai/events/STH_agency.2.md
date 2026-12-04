# Interspecies Medical Exchange

- **Type:** Event
- **ID:** `STH_agency.2`
- **Listed in:** [Events > STH_agency](https://www.stnewhorizons.org/ai/events/groups/sth-agency.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.2](https://www.stnewhorizons.org/events.html?namespace=STH_agency&selectedEvent=STH_agency.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_agency` (faction: generic, category: misc, 41 events)
- **Title:** Interspecies Medical Exchange (text key `STH_agency.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_IME1` ([image](https://www.stnewhorizons.org/pictures/IME1.webp))
- **Source file:** `STH_agency_events.txt`

## Description

While the medical needs of most species are unique, there is logic in pooling resources to aid research.

Doctors from across the \[Root.GetName\], led by Doctor \[foundedIME.GetName\], have proposed the formation of the Interspecies Medical Exchange, to promote medical research and cross-species collaboration. While there are costs associated with maintaining the organisation, the benefits are likely to far outweigh them.

If funded, Doctor \[foundedIME.GetName\] would be placed on permanent secondment to the Interspecies Medical Exchange.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 20
- Is a normal country
- Is not an Assimilator
- Is Borg Empire: **no**
- Is Infester: **no**
- Country flag *"alpha_beta_empire"* is set
- **Not:** Country flag *"IME_member"* is set
- Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic OR Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **Not:** Is a Vulcan story empire
- **Not:** Country flag *"recentIMECreateRequest"* is set
- **For any owned leader where:**
  - Is Medical Leader: **yes**
- **Not:** Global flag *"consideringIME"* is set
- **Not:** Target "interspecies medical exchange" exists
- Has Energy Credits: Amount: more than 99

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"consideringIME"*
- **Pick a random owned leader:**
  - **Where:**
    - Is Medical Leader: **yes**
    - Leader Class: Scientist
  - Remember this globally as target *"foundedIME"*

## Options (2)

1. Fund the Interspecies Medical Exchange.
2. Now is not the time.

## Option 1 of 2: Fund the Interspecies Medical Exchange.

Button text key: `STH_agency.1.a`

### Effects

- Small Fixed Energy Cost: **yes**
- Apply modifier **"Interspecies Medical Exchange"** for -1 days
- ***Behind the scenes:***
  - Trigger event [STH_agency.10](https://www.stnewhorizons.org/ai/events/STH_agency.10.md)

### Triggers events

- [`STH_agency.10`](https://www.stnewhorizons.org/ai/events/STH_agency.10.md)

## Option 2 of 2: Now is not the time.

Button text key: `STH_agency.1.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"recentIMECreateRequest"* (1440 days)

### Flags set

`recentIMECreateRequest`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Remove global flag *"consideringIME"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [`STH_agency.10`](https://www.stnewhorizons.org/ai/events/STH_agency.10.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.50.md) (`STH_agency.50`)
- depth 10: [`STH_agency.10`](https://www.stnewhorizons.org/ai/events/STH_agency.10.md)
- depth 11: [Interspecies Medical Exchange](https://www.stnewhorizons.org/ai/events/STH_agency.2.md) (`STH_agency.2`) <- **this event**

## Flags set by this event

`consideringIME`, `recentIMECreateRequest`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
