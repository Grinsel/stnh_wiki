# The Zhat Vash

- **Type:** Event
- **ID:** `STH_admonition.8`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.8](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Zhat Vash (text key `STH_admonition.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_zhatVash1` ([image](https://www.stnewhorizons.org/pictures/zhatVash1.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The Zhat Vash are an ancient and secret Romulan cabal of Tal Shiar operatives. According to sources, it was thousands upon thousands of years old, and it supposedly predated the departure of the Romulan people from Vulcan. In Romulan the term Zhat Vash is used to refer to the dead, the 'only reliable keepers of secrets'. Their sole purpose is to prevent the utter devastation wrought by the synthetic 'Destroyer', called Seb-Cheneb, contained within the Admonition, they dedicated themselves to eliminating synthetics so as to prevent another such event. Subsequent generations of Zhat Vash would also submit themselves to Admonition, so as to strengthen themselves for their task. The last question remains, should we embrace the Zhat Vash or put an end to this legend...

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **Not:** Country flag *"romulan_zhat_vash_active"* is set

## Options (2)

1. Embrace the Zhat Vash.
2. Reject the Zhat Vash.

## Option 1 of 2: Embrace the Zhat Vash.

Button text key: `STH_admonition.8.a`

**Tooltip:** *Embracing the Zhat Vash will open up specific story lines and gameplay features unique to this faction. A new edict will be available that, when activated, will empower the Zhat Vash to act against the rise of synthetic life. As a result of the edict, the Romulan Star Empire will be severely restricted in its use of AI technology.* (key `romulan_zhat_vash.tooltip`)

### Effects

- **Give Technology:**
  - Tech: Zhat Vash
- Set country flag *"romulan_zhat_vash_active"*
- Gain Influence +100, Unity +10, Society Research +400

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 90`

### Flags set

`romulan_zhat_vash_active`

## Option 2 of 2: Reject the Zhat Vash.

Button text key: `STH_admonition.8.b`

**Tooltip:** *Rejecting the Zhat Vash will limit the Zhat Vash-related side missions and flavour from this playthrough. Major storylines may still occur but will be limited.* (key `romulan_zhat_vash_reject.tooltip`)

### Effects

- Set country flag *"romulan_zhat_vash_reject"*
- Gain Influence +10, Unity +100, Physics Research +400

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`romulan_zhat_vash_reject`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md)
- depth 5: [The Zhat Vash](https://www.stnewhorizons.org/ai/events/STH_admonition.8.md) (`STH_admonition.8`) <- **this event**

## Flags set by this event

`romulan_zhat_vash_active`, `romulan_zhat_vash_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
