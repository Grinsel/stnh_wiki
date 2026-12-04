# Children of \[romulan_nova_rescue_planet.GetName\]

- **Type:** Event
- **ID:** `STH_admonition.129`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.129](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.129)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Children of \[romulan_nova_rescue_planet.GetName\] (text key `STH_admonition.129.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_admonition_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The empire rages with fury at the devastation wrought on one of its major colonies, the howls warning the dead of new warriors approaching the gates of Sto-vo-Kor fill the air. Whilst the synthetic units lie defeated at the hands of our warriors, there is little honour to be found in defeating enemies that have no soul or no honour of their own. Many within the High Council chambers are calling for the immediate destruction of all remaining synthetic units and the destruction of the remaining research.

Time has come to start looking at repairing and healing the damage done.

## Description variant 2 of 4

The red plains of Mars are still on fire, the once proud world lies in tatters as a result of the rogue synths devastating attack against the planet and the Utopia Planitia fleet yards. The death toll continues to rise, and with each passing day more fatalities come in. Outpouring of grief and anger come in from across the Federation worlds. A motion to ban the use of synthetic life is already being whispered in the streets of Paris, London and in the icy caves on Andoria.

Before any further actions can be taken, we must look to start the repair work, sending any available Heroic Engineer should speed up the process.

## Description variant 3 of 4

All of Cardassian mourns the lives lost on \[romulan_nova_rescue_planet.GetName\], the once proud facilities and shipyards, the pride of Cardassian engineering still burn and the fires on the surface still rage with a fury that matches the Cardassian peoples hurt pride. The streets on Cardassia prime bristle with the topic of synthetic use and a call for a blanket ban on this technology and a complete removal of all remaining units.

Our next action should be to begin the repair work and mend the damage.

## Description variant 4 of 4

The Tholian worlds are use to fire and the heat, but even by the standards seen on Tholia Prime the destruction caused by the A500 synth attack was particularly devastating. The fury and anger from across the Tholian Assembly burns hot and the anger towards artificial life is simmering.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Romulan Nova Rescue Planet
  - Apply modifier **"This Planet Burns"** for 1800 days

## Options (4)

1. We will survive.
2. Fund a major recovery project.
3. Fund a small recovery project.
4. We must reform the UFP to survive.

## Option 1 of 4: We will survive.

Button text key: `STH_admonition.129.a`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

### Triggers events

- [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)

## Option 2 of 4: Fund a major recovery project.

Button text key: `STH_admonition.129.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Stnh Commander: **yes**
  - Has trait **Heroic Engineer**
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 10000
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: at least 5000
- **Resource Stockpile Compare:**
  - Resource: Food
  - Value: at least 5000

### Effects

- Gain Energy Credits -10000, Minerals -5000, Latinum -100, Food -5000
- **Enable special project:**
  - Name: Send Aid to attacked planet
  - Location: Event Target:Romulan Nova Rescue Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 60`

## Option 3 of 4: Fund a small recovery project.

Button text key: `STH_admonition.129.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Heroic Engineer** OR Has trait **Engineer** OR Has trait **Miracle Worker**
- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 2000
- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: at least 2000
- **Resource Stockpile Compare:**
  - Resource: Food
  - Value: at least 2000

### Effects

- Gain Energy Credits -2000, Minerals -2000, Latinum -50, Food -2000
- **Enable special project:**
  - Name: Send Aid to attacked planet
  - Location: Event Target:Romulan Nova Rescue Planet
- **Enable special project:**
  - Name: Send Aid to attacked planet
  - Location: Event Target:Romulan Nova Rescue Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`

## Option 4 of 4: We must reform the UFP to survive.

Button text key: `STH_admonition.129.d`

### Effects

- Trigger event [STH_admonition.130](https://www.stnewhorizons.org/ai/events/STH_admonition.130.md) after 30 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Major United Federation of Planet Reforms](https://www.stnewhorizons.org/ai/events/STH_admonition.130.md) (`STH_admonition.130`)

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.128`](https://www.stnewhorizons.org/ai/events/STH_admonition.128.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Major United Federation of Planet Reforms](https://www.stnewhorizons.org/ai/events/STH_admonition.130.md) (`STH_admonition.130`) - from option 4
- [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Supernova Refugee Crisis](https://www.stnewhorizons.org/ai/events/STH_admonition.155.md) (`STH_admonition.155`)
- depth 5: [Synthetics Expert Resigns](https://www.stnewhorizons.org/ai/events/STH_admonition.152.md) (`STH_admonition.152`)
- depth 6: [Children of \[romulan_nova_rescue_planet.GetName\] Aftermath](https://www.stnewhorizons.org/ai/events/STH_admonition.150.md) (`STH_admonition.150`)
- depth 7: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.129.md) (`STH_admonition.129`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
