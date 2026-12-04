# Pirate raiders defeated in battle

- **Type:** Event
- **ID:** `STH_pirate.6`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.6](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Pirate raiders defeated in battle (text key `STH_pirate.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_pirate_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Despite the fearsome attack our fleet was able to repel the attack and defeat the raiders.

Unfortunately there was no indicuation of who the raiders were or what their intentions towards our transport. However the surviors describe snarling and hissing noises and report that several members of the crew were forcibly remove from the ship.

**Condition** (this text is used if):

- Country flag *"attempt_rescue"* is set

## Description variant 2 of 2

Despite the fearsome attack our fleet was able to repel the attack and defeat the raiders.

Unfortunately there was no indicuation of who the raiders were or what their intentions towards our transport. It is unfortunate that we were unable to safe the crew.

**Condition** (this text is used if):

- **Not:** Country flag *"no_attempt_rescue"* is set

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"gorn_raiding_pirate_country"* is set
- **The source (3rd level):**
  - Fleet flag *"gorn_raiding_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"gorn_raiding_pirate_country"* is set
  - Destroy country: yes
- **If the following is true:**
  - Country flag *"attempt_rescue"* is set
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Leader flag *"gorn_pirate_rescue_ship"* is set
      - **Modifier:**
        - `factor = 100`
        - **For any owned leader where:**
          - Leader flag *"una_chin_riley"* is set
      - Set country flag *"laan_saved"*
    - **30:**

## Options (3)

1. The survivors are relieved.
2. The attackers have been defeated.
3. Ensure the survivors are treated with care.

## Option 1 of 3: The survivors are relieved.

Button text key: `STH_pirate.6.a`

### Shows if

The option is only shown if:

- **Any one of:**
  - Country flag *"no_attempt_rescue"* is set
  - **Not:** Country flag *"attempt_rescue"* is set

### Effects

- Small Fixed Minerals Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 2 of 3: The attackers have been defeated.

Button text key: `STH_pirate.6.b`

### Shows if

The option is only shown if:

- Country flag *"attempt_rescue"* is set
- **Not:** Country flag *"laan_saved"* is set

### Effects

- Medium Fixed Crew Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Option 3 of 3: Ensure the survivors are treated with care.

Button text key: `STH_pirate.6.c`

### Shows if

The option is only shown if:

- Country flag *"attempt_rescue"* is set
- Country flag *"laan_saved"* is set

### Effects

- Medium Fixed Crew Reward: **yes**
- Trigger event [STH_hero_age.41](https://www.stnewhorizons.org/ai/events/STH_hero_age.41.md) after 3600 days (random delay up to 200 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [La'an Noonien-Singh](https://www.stnewhorizons.org/ai/events/STH_hero_age.41.md) (`STH_hero_age.41`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [La'an Noonien-Singh](https://www.stnewhorizons.org/ai/events/STH_hero_age.41.md) (`STH_hero_age.41`) - from option 3

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Pirate raiders defeated in battle](https://www.stnewhorizons.org/ai/events/STH_pirate.6.md) (`STH_pirate.6`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Pirate raiders defeated in battle](https://www.stnewhorizons.org/ai/events/STH_pirate.6.md) (`STH_pirate.6`) <- **this event**
- depth 1: [La'an Noonien-Singh](https://www.stnewhorizons.org/ai/events/STH_hero_age.41.md) (`STH_hero_age.41`)

## Flags set by this event

`laan_saved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
