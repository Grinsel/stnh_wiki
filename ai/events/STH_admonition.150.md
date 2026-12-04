# Children of \[romulan_nova_rescue_planet.GetName\] Aftermath

- **Type:** Event
- **ID:** `STH_admonition.150`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.150](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of \[romulan_nova_rescue_planet.GetName\] Aftermath (text key `STH_admonition.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

As the dust settles on the devastated world of \[romulan_nova_rescue_planet.GetName\], it is time to look to the future. In the aftermath of the attack the ruling council of \[romulan_nova_rescue_country.GetName\] have forced a ban on the further development and research into Synthetic life.

As a result of the ban \[admonition_scientist.GetName\] has fled our borders to parts unknown. The remaining A500 units have been terminated, yet suspicion and anger towards A.I linger. For now it is time to heal and recover.

## Options (2)

1. Research into Synthetic Life is banned.
2. Allow Synthetic usage to continue.

## Option 1 of 2: Research into Synthetic Life is banned.

Button text key: `STH_admonition.150.a`

### Effects

- Set country flag *"children_of_mars_complete"*
- Set country flag *"ai_banned"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"admonition_scientist"* is set
  - +100 Add Experience
  - Remember this globally as target *"admonition_scientist_exile"*
  - Exile leader as: admonition_scientist_exile
- Trigger event [STH_admonition.152](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) after 7 days (random delay up to 5 days)
- Apply modifier **"Ban on all synthetic tech"** for 3600 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)

### Flags set

`ai_banned`, `children_of_mars_complete`

## Option 2 of 2: Allow Synthetic usage to continue.

Button text key: `STH_admonition.150.b`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 500

### Effects

- Set country flag *"children_of_mars_complete"*
- Colossal Fixed Influence Cost: **yes**
- Set country flag *"ai_allowed"*
- **Add Stored Research:**
  - Type: Physics
  - `amount = 250`
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 1250`
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"admonition_scientist"* is set
  - +200 Add Experience
  - Remember this globally as target *"admonition_scientist_exile"*
  - Exile leader as: admonition_scientist_exile
- Trigger event [STH_admonition.152](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) after 7 days (random delay up to 5 days)
- Apply modifier **"Fear of AI"** for 3600 days

### Triggers events

- [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)

### Flags set

`ai_allowed`, `children_of_mars_complete`

## Triggered By (3)

Events that fire this event:

- [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.129.md) (`STH_admonition.129`) - via option 1 "We will survive."
- [Aid rendered to \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.145.md) (`STH_admonition.145`) - via option 1 "Good News."
- [Aid rendered to \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.146.md) (`STH_admonition.146`) - via option 1 "Good News."

## Triggers (1)

Events this event fires:

- [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`) - from option 1, option 2

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)
- depth 6: [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`) <- **this event**

## Flags set by this event

`ai_allowed`, `ai_banned`, `children_of_mars_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
