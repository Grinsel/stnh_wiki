# Romulan Sun Supernova

- **Type:** Event
- **ID:** `STH_admonition.122`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.122](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.122)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Sun Supernova (text key `STH_admonition.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zhatVash2` ([image](https://www.stnewhorizons.org/pictures/zhatVash2.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Praetor, all may not be lost, the commander of the Tal Shiar has contacted us via a private link, they claim to speak on behalf of an organisation called the Zhat Vash. They claim to have access to information which could be used to quell the issues within our sun, but it comes at a price. They claim that buried deep within the Borg Artifact is a technology assimilated by the Borg Collective that could be used to stabilize the homeworld's star.

The price for this information is the freedom to sabotage our allies synthetic programme which they are using to build their rescue fleets.

The mysterious figure assures us that there will be no fall back on the Romulan Star Empire, after all, who would sabotage their savours?

This would be a huge gamble.

## Description variant 2 of 2

We have been contacted by our liaison within the Tal Shiar, they claim to have information from a group called the Zhat Vash, which could save the homeworld's sun, but it comes at a price and an opportunity for revenge on the those within \[romulan_nova_rescue_country.GetName\] who previously abandoned us to a fiery death. Deep within the archives of the Borg Artifact hides a technology from a species long assimilated which could be used to save our homeworld.

In exchange they want to launch a covert attack on the Android factories on the planet \[romulan_nova_rescue_planet.GetName\], this could be a chance to deal the revenge so many Romulans crave and save our home.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Abort Special Project:**
    - Type: Use Synthetics Work force to boost production
    - Location: Event Target:Romulan Nova Rescue Planet
  - **Random Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: BorgartifactDebris
    - Remember this as target *"romulan_borg_artifact_debris_field"*
  - **Random Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Romulan Borg Artifact Debris Field
    - Remember this as target *"romulan_borg_artifact_debris_field"*

## Options (7)

1. Launch the attack.
2. Launch the attack.
3. Launch the attack.
4. Reject the plan.
5. Reject the plan.
6. We must accept our fate.
7. Launch the attack.

## Option 1 of 7: Launch the attack.

Button text key: `STH_admonition.122.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled
  - **Any Ambient Object:**
    - Is Ambient Object Type: The Artifact

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
  - Set global flag *"children_of_mars_attack"*
  - **Enable special project:**
    - Name: Obtain the Technology to save the Star
    - Location: Event Target:Romulan Borg Artifact Debris Field
  - **Target "romulan nova rescue country":**
    - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_nova_rescue_country"* is set
      - **The owner:**
        - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)

### Flags set

`children_of_mars_attack`

## Option 2 of 7: Launch the attack.

Button text key: `STH_admonition.122.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled
  - Global flag *"borg_artifact_destroyed_combat"* is set
  - **None of these:**
    - Global flag *"borg_artifact_built"* is set
    - Global flag *"the_borg_artifact_ship_abandoned"* is set
    - **Any Ambient Object:**
      - Is Ambient Object Type: The Artifact

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
  - Set global flag *"children_of_mars_attack"*
  - **Enable special project:**
    - Name: Obtain the Technology to save the Star
    - Location: Event Target:Romulan Borg Artifact Debris Field
  - **Target "romulan nova rescue country":**
    - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_nova_rescue_country"* is set
      - **The owner:**
        - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)

### Flags set

`children_of_mars_attack`

## Option 3 of 7: Launch the attack.

Button text key: `STH_admonition.122.c`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled
  - Global flag *"the_borg_artifact_ship_abandoned"* is set
  - **None of these:**
    - Global flag *"borg_artifact_built"* is set
    - Global flag *"borg_artifact_destroyed_combat"* is set
    - **Any Ambient Object:**
      - Is Ambient Object Type: The Artifact

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
  - Set global flag *"children_of_mars_attack"*
  - **Enable special project:**
    - Name: Obtain the Technology to save the Star
    - Location: Event Target:Romulan Borg Artifact Debris Field

### Flags set

`children_of_mars_attack`

## Option 4 of 7: Reject the plan.

Button text key: `STH_admonition.122.e`

### Shows if

The option is only shown if:

- **The owner:**
  - Has Edict: Edict Zhat Vash
  - Is player-controlled

### Effects

- **The owner:**
  - Medium Fixed Influence Cost: **yes**
  - Trigger event [STH_admonition.123](https://www.stnewhorizons.org/ai/events/STH_admonition.123.md) after 5 days
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Romulan Supernova
    - Set Situation Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Romulan Leader assassinated](https://www.stnewhorizons.org/ai/events/STH_admonition.123.md) (`STH_admonition.123`)

## Option 5 of 7: Reject the plan.

Button text key: `STH_admonition.122.e`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has Edict: Edict Zhat Vash

### Effects

- **The owner:**
  - Medium Fixed Influence Cost: **yes**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Romulan Supernova
    - Set Situation Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 6 of 7: We must accept our fate.

Button text key: `STH_admonition.122.f`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- ***Behind the scenes:***
  - Abort Situation: This
  - **The owner:**
    - Trigger event [STH_admonition.136](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) after 360 days (random delay up to 180 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)

## Option 7 of 7: Launch the attack.

Button text key: `STH_admonition.122.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled

### Effects

- **The owner:**
  - Large Fixed Influence Reward: **yes**
  - Set global flag *"children_of_mars_attack"*
  - **Randomly choose one of:**
    - **50:**
      - **Random Situation:**
        - **Where:**
          - Is Situation Type: Romulan Supernova
        - Trigger event [STH_admonition.134](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) after 100 days (random delay up to 30 days)
    - **50:**
      - Trigger event [STH_admonition.136](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) after 100 days (random delay up to 30 days)
  - **Target "romulan nova rescue country":**
    - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_nova_rescue_country"* is set
      - **The owner:**
        - Trigger event [STH_admonition.124](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) after 5 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)

### Flags set

`children_of_mars_attack`

## Triggers (3)

Events this event fires:

- [Romulan Leader assassinated](https://www.stnewhorizons.org/ai/events/STH_admonition.123.md) (`STH_admonition.123`) - from option 4
- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`) - from option 1, option 2, option 7
- [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`) - from option 6, option 7

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`) <- **this event**

## Flags set by this event

`children_of_mars_attack`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
