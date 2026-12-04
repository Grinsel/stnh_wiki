# Multiplayer Naval Cap Setup

- **Type:** Event
- **ID:** `sth_start.10015`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10015](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Multiplayer Naval Cap Setup (text key `sth_start.10015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mainMod1` ([image](https://www.stnewhorizons.org/pictures/mainMod1.webp))
- **Source file:** `STH_start.txt`

## Description

Multiplayer setup requires a little restraint, mon capitaine. This synchronized choice is shown to every player so the host cannot be skipped by setup timing.

Only the game host should confirm a setting. The first confirmation applies the same global naval cap penalty setting to every country.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **yes**
- Is player-controlled

## Options (6)

1. Enable Naval Cap Penalty (Host Decision).
2. Keep Naval Cap Penalty ON (Host Decision).
3. Disable Naval Cap Penalty (Host Decision).
4. Keep Naval Cap Penalty OFF (Host Decision).
5. Leave This Decision to the Host.
6. Naval Cap Setting Confirmed.

## Option 1 of 6: Enable Naval Cap Penalty (Host Decision).

Button text key: `sth_start.10015.enable`

**Tooltip:** *Host decision. Enables the optional harsh ship upkeep penalty for every country that exceeds its Navy Cap.* (key `sth_start.10015.enable.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- **Not:** Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Green Option
- Set global flag *"sth_naval_cap_penalty_on"*
- Set global flag *"sth_mp_naval_cap_penalty_configured"*
- Remove global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- *Log: "STH_START: MP host enabled naval cap penalty"*
- **For every country:**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Flags set

`sth_mp_naval_cap_penalty_configured`, `sth_naval_cap_penalty_on`

## Option 2 of 6: Keep Naval Cap Penalty ON (Host Decision).

Button text key: `sth_start.10015.enabled`

**Tooltip:** *Host decision. Confirms that the optional naval cap penalty remains enabled for every country.* (key `sth_start.10015.enabled.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Green Option
- Set global flag *"sth_mp_naval_cap_penalty_configured"*
- Remove global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- *Log: "STH_START: MP host confirmed naval cap penalty enabled"*
- **For every country:**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Flags set

`sth_mp_naval_cap_penalty_configured`

## Option 3 of 6: Disable Naval Cap Penalty (Host Decision).

Button text key: `sth_start.10015.disable`

**Tooltip:** *Host decision. Disables the optional naval cap penalty for every country and completes multiplayer setup.* (key `sth_start.10015.disable.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Red Option
- Remove global flag *"sth_naval_cap_penalty_on"*
- Set global flag *"sth_mp_naval_cap_penalty_configured"*
- Remove global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- *Log: "STH_START: MP host disabled naval cap penalty"*
- **For every country:**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Flags set

`sth_mp_naval_cap_penalty_configured`

## Option 4 of 6: Keep Naval Cap Penalty OFF (Host Decision).

Button text key: `sth_start.10015.disabled`

**Tooltip:** *Host decision. Confirms that the optional naval cap penalty remains disabled for every country.* (key `sth_start.10015.disabled.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set
- **Not:** Global flag *"sth_naval_cap_penalty_on"* is set

### Effects

- Custom Gui: STH Red Option
- Set global flag *"sth_mp_naval_cap_penalty_configured"*
- Remove global flag *"sth_mp_naval_cap_penalty_prompt_active"*
- *Log: "STH_START: MP host confirmed naval cap penalty disabled"*
- **For every country:**
  - Trigger event [sth_start.9](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Triggers events

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)

### Flags set

`sth_mp_naval_cap_penalty_configured`

## Option 5 of 6: Leave This Decision to the Host.

Button text key: `sth_start.10015.not_host`

**Tooltip:** *Exit without changing the global setting. The prompt will return if the host has not confirmed a choice.* (key `sth_start.10015.not_host.tooltip`)

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_mp_naval_cap_penalty_configured"* is set

## Option 6 of 6: Naval Cap Setting Confirmed.

Button text key: `sth_start.10015.configured`

**Tooltip:** *The host has already confirmed the synchronized naval cap setting.* (key `sth_start.10015.configured.tooltip`)

### Shows if

The option is only shown if:

- Global flag *"sth_mp_naval_cap_penalty_configured"* is set

## Triggered By (1)

Events that fire this event:

- [`sth_start.10017`](https://www.stnewhorizons.org/ai/events/sth_start.10017.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [`sth_start.9`](https://www.stnewhorizons.org/ai/events/sth_start.9.md)
- depth 3: [Multiplayer Naval Cap Setup](https://www.stnewhorizons.org/ai/events/sth_start.10015.md) (`sth_start.10015`) <- **this event**

## Flags set by this event

`sth_mp_naval_cap_penalty_configured`, `sth_naval_cap_penalty_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
