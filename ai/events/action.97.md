# Birth of the Galactic Market

- **Type:** Event
- **ID:** `action.97`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.97](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.97)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Birth of the Galactic Market (text key `action.97.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

De facto galactic trade, unbound by the performance of international diplomacy, has existed since we first discovered that we are not alone in the universe. As new borders are discovered and old ones redrawn across the galaxy, galactic leaders agree that it is time to legitimize this commercial forum so that all may benefit.

In the coming years, independent traders and government agencies will be looking to establish a quasi-centralized hub for galactic commerce. We would surely benefit were this hub to fall within \[Root.GetAdj\] space, so we can choose to promote one of our worlds for this purpose.

**Condition** (this text is used if):

- **None of these:**
  - Is Xenophobe
  - Has authority type **Corporate**

## Description variant 2 of 3

It is a regrettable fact that we have consistently failed to quash the illicit trade with the xenos. Equally regrettable is that the economic benefits of a largely anonymous forum for trade decoupled from international relations cannot be denied.

In the coming years, independent traders and government agencies will be looking to establish a quasi-centralized hub for galactic commerce. The economic gains from playing host to such a nexus might well outweigh the burden of harboring alien goods, so we can choose to promote one of our worlds for this purpose.

**Condition** (this text is used if):

- Is Xenophobe

## Description variant 3 of 3

The customers, clients, and rubes of the galaxy at long last seem ready to accept a quasi-centralized platform for deregulated, mid-scale international commerce.

We can promote one of our worlds to play host to this commercial hub, to maximize potential revenue.

**Condition** (this text is used if):

- Has authority type **Corporate**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"market_nomination_eligible"*

## Options (2)

1. Let commerce flow!
2. Understood.

## Option 1 of 2: Let commerce flow!

Button text key: `action.96.a`

**Tooltip:** *Unlocks Decision: Nominate for Galactic Market Hub* (key `enable_decision_market_nomination`)

### Shows if

The option is only shown if:

- Has authority type **Corporate**

## Option 2 of 2: Understood.

Button text key: `action.96.b`

**Tooltip:** *Unlocks Decision: Nominate for Galactic Market Hub* (key `enable_decision_market_nomination`)

### Shows if

The option is only shown if:

- **Not:** Has authority type **Corporate**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Tooltip info:**
  - **Begin event chain:**
    - Event Chain: Market Founding Chain
    - **Target:** this

## Triggered By (1)

Events that fire this event:

- [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`)
- depth 1: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`) <- **this event**
- depth 1: [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md)
- depth 2: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`)
- depth 3: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.104.md) (`action.104`)
- depth 4: [Galactic Market: Established](https://www.stnewhorizons.org/ai/events/action.101.md) (`action.101`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `market_founding_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_financial_instruments`
- **Source file:** `00_event_chains_3.txt`
- **Other events referring to it (2):** [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`), [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md)

## Flags set by this event

`market_nomination_eligible`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
