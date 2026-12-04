# Birth of the Galactic Market

- **Type:** Event
- **ID:** `action.96`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.96](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.96)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Birth of the Galactic Market (text key `action.96.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `GFX_evt_financial_instruments` ([image](https://www.stnewhorizons.org/pictures/financial_instruments.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

De facto galactic trade, unbound by the performance of international diplomacy, has existed since we first discovered that we are not alone in the universe. As new borders are discovered and old ones redrawn across the galaxy, galactic leaders agree that it is time to legitimize this commercial forum so that all may benefit.

In the coming years, independent traders and government agencies will be looking to establish a quasi-centralized hub for galactic commerce. We would surely benefit were this hub to fall within \[Root.GetAdj\] space, so we can choose to promote one of our worlds for this purpose.

**Condition** (this text is used if):

- Is not Xenophobe

## Description variant 2 of 2

It is a regrettable fact that we have consistently failed to quash the illicit trade with the xenos. Equally regrettable is that the economic benefits of a largely anonymous forum for trade decoupled from international relations cannot be denied.

In the coming years, independent traders and government agencies will be looking to establish a quasi-centralized hub for galactic commerce. The economic gains from playing host to such a nexus might well outweigh the burden of harboring alien goods, so we can choose to promote one of our worlds for this purpose.

**Condition** (this text is used if):

- Is Xenophobe

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"ongoing_market_nomination"*
- Set country flag *"market_nomination_eligible"*
- Trigger event [action.98](https://www.stnewhorizons.org/ai/events/action.98.md) after 1800 days
- **Begin event chain:**
  - Event Chain: Market Founding Chain
  - **Target:** this
- **Every Playable Country:**
  - **Where:**
    - Has communications with The root scope
    - **None of these:**
      - Is the same as The root scope
      - Is homicidal
  - **Begin event chain:**
    - Event Chain: Market Founding Chain
    - **Target:** this
  - Trigger event [action.97](https://www.stnewhorizons.org/ai/events/action.97.md)

## Options (2)

1. Let commerce flow!
2. Understood.

## Option 1 of 2: Let commerce flow!

Button text key: `action.96.a`

### Shows if

The option is only shown if:

- Has authority type **Corporate**

## Option 2 of 2: Understood.

Button text key: `action.96.b`

### Shows if

The option is only shown if:

- **Not:** Has authority type **Corporate**

## After Effects

Executed after the player has picked an option (whichever it is):

- *Unlocks Decision: Nominate for Galactic Market Hub*
- **Tooltip info:**
  - **Begin event chain:**
    - Event Chain: Market Founding Chain
    - **Target:** this

## Triggers (2)

Events this event fires:

- [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`) - from the event's own effects (not a specific option)
- [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`) <- **this event**
- depth 1: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`)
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
- **Other events referring to it (2):** [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`), [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md)

## Flags set by this event

`market_nomination_eligible`, `ongoing_market_nomination`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
