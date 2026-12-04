# We now control the Borg Artifact

- **Type:** Event
- **ID:** `STH_admonition.52`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.52](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** We now control the Borg Artifact (text key `STH_admonition.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Our teams have reported back that they have successfully secured the Borg ship which is being dubbed the The Artifact. The ship still contains thousands of drones and working Borg technology, but without the link to the Collective the vessel is in permanent hibernation mode and our for the taking. The resource we could obtain from the technology and from the data nexus will propel our research forward and give the Romulan Empire a critical edge against other major powers. However, we should never forget that the Borg are never completely docile and a Borg cube will always present a significant threat to our way of life.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_borg_artifact_claimed"*

## Options (3)

1. The Artifact is ours.
2. The risk is too great - abandon the Cube.
3. We must destroy it now.

## Option 1 of 3: The Artifact is ours.

Button text key: `STH_admonition.52.a`

### Effects

- Gain Energy Credits -2000, Minerals -1000, Trained Officers -50
- **Add Stored Research:**
  - Type: Physics
  - `amount = 200`
- Trigger event [STH_admonition.53](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) after 80 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 80`

### Triggers events

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`)

## Option 2 of 3: The risk is too great - abandon the Cube.

Button text key: `STH_admonition.52.b`

### Effects

- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - The owner exists
      - Has Carrier Flag: Planet Terix
  - **Every Ship In System:**
    - **Where:**
      - Ship flag *"romulan_borg_artifact_ship"* is set
    - Destroy Ship: THIS
  - **Create Ambient Object:**
    - Type: The Artifact
    - Location: Event Target:Romulan Borg Artifact Debris Field
  - **Last Created Ambient Object:**
    - Remember this globally as target *"the_borg_artifact_2"*
    - Set Ambient Object Flag: The Borg Artifact 2
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +10 Distance
      - +50 Angle
    - Set Ambient Object Flag: Borg Debris
  - Set global flag *"the_borg_artifact_ship_abandoned"*
- **For every country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "romulan star empire"
    - **Not:** Is the same as Target "romulan star empire"
  - Trigger event [STH_admonition.54](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Borg Cube claimed by Romulus](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md) (`STH_admonition.54`)

### Flags set

`borg_debris`, `the_borg_artifact_2`, `the_borg_artifact_ship_abandoned`

## Option 3 of 3: We must destroy it now.

Button text key: `STH_admonition.52.c`

### Effects

- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - The owner exists
      - Has Carrier Flag: Planet Terix
  - **Every Ship In System:**
    - **Where:**
      - Ship flag *"romulan_borg_artifact_ship"* is set
    - Destroy Ship: THIS
- Set global flag *"the_borg_artifact_ship_destroyed"*
- Trigger event [STH_admonition.55](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md) after 60 days (random delay up to 30 days)
- **For every country:**
  - **Where:**
    - Is a normal country
    - Has communications with Target "romulan star empire"
    - **Not:** Is the same as Target "romulan star empire"
  - Trigger event [STH_admonition.55](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md) (`STH_admonition.55`)

### Flags set

`the_borg_artifact_ship_destroyed`

## Triggered By (2)

Events that fire this event:

- [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`) - via option 2 "Send in a team."
- [Ferengi Pirates destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.63.md) (`STH_admonition.63`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`) - from option 1
- [Borg Cube claimed by Romulus](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md) (`STH_admonition.54`) - from option 2
- [Borg Artifact destroyed](https://www.stnewhorizons.org/ai/events/STH_admonition.55.md) (`STH_admonition.55`) - from option 3

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`) <- **this event**

## Flags set by this event

`borg_debris`, `romulan_borg_artifact_claimed`, `the_borg_artifact_2`, `the_borg_artifact_ship_abandoned`, `the_borg_artifact_ship_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
