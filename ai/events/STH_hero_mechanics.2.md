# Career decision to be made

- **Type:** Event
- **ID:** `STH_hero_mechanics.2`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Career decision to be made (text key `STH_hero_mechanics.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

After a long and distinguised career within \[Root.Owner.GetName\], it is time for \[potential_retirement_leader.GetName\] to consider their career options and potential retirement.

\[potential_retirement_leader.GetSheHe\] may decide to retire from service, continue their service, move into academia - to help train the next generation or move into a senior role within their chain of command and behind the scenes.

What decision should be made?

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"leader_retirement_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - Remember this as target *"potential_retirement_leader"*

## Options (5)

1. Retire from active service.
2. Remain in active service.
3. Move into a teaching role.
4. Take an office role.
5. Take a role as an official.

## Option 1 of 5: Retire from active service.

Button text key: `STH_hero_mechanics.2.a`

### Effects

- Large Political Bundle: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**

### Flags set

`leader_retirement_cooldown`

## Option 2 of 5: Remain in active service.

Button text key: `STH_hero_mechanics.2.b`

### Effects

- Medium Fixed Unity Reward: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - +50 Add Experience
  - Gain trait: **Career Leader**
  - **Randomly choose one of:**
    - **35:**
    - **30:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Is Stnh Commander:
        - Has trait **Rear Admiral** OR Has trait **Fleet Admiral**
      - Gain trait: **Commodore**
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Is Stnh Commander:
        - Has trait **Rear Admiral** OR Has trait **Fleet Admiral**
      - Gain trait: **Rear Admiral**
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Is Stnh Commander:
        - Has trait **Rear Admiral** OR Has trait **Fleet Admiral**
      - Gain trait: **Fleet Admiral**
      - **If the following is true:**
        - Has trait **Rear Admiral**
      - **Then do:**
        - Lose trait: **Rear Admiral**
- Apply modifier **"A living legend continues to serve"** for 900 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`

### Flags set

`leader_retirement_cooldown`

## Option 3 of 5: Move into a teaching role.

Button text key: `STH_hero_mechanics.2.c`

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**
- Apply modifier **"Legend Teaching at the Academy"** for 1750 days

### Flags set

`leader_retirement_cooldown`

## Option 4 of 5: Take an office role.

Button text key: `STH_hero_mechanics.2.d`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader flag *"considering_retirement"* is set
  - Is Stnh Commander: OR Leader Class: Scientist

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - **Kill leader:**
    - Show Notification: **no**
- Apply modifier **"Legend in the Admiralty"** for 1750 days

### Flags set

`leader_retirement_cooldown`

## Option 5 of 5: Take a role as an official.

Button text key: `STH_hero_mechanics.2.e`

### Requires

The option can only be picked if:

- **For any owned leader where:**
  - Leader flag *"considering_retirement"* is set
  - Is Stnh Commander: OR Leader Class: Scientist

### Effects

- Medium Fixed Unity Cost: **yes**
- Set country flag *"leader_retirement_cooldown"* (1000 days)
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"considering_retirement"* is set
  - Change Leader Class: Official

### Flags set

`leader_retirement_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_hero_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_hero_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.1.md)
- depth 1: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.2.md) (`STH_hero_mechanics.2`) <- **this event**

## Flags set by this event

`leader_retirement_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
