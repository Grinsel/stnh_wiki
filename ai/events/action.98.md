# action.98

- **Type:** Event
- **ID:** `action.98`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.98](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.98)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `on_action_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Playable Country:**
  - **Where:**
    - Event chain *"market_founding_chain"* is active
  - End event chain: *"market_founding_chain"*
- Remove global flag *"ongoing_market_nomination"*
- **Pick a random country:**
  - **Where:**
    - Is a normal country
    - Country flag *"market_nomination_eligible"* is set
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 50`
      - Set variable *"market_rating"* = 5
    - **Modifier:**
      - `add = 40`
      - Set variable *"market_rating"* = 4
    - **Modifier:**
      - `add = 30`
      - Set variable *"market_rating"* = 3
    - **Modifier:**
      - `add = 20`
      - Set variable *"market_rating"* = 2
    - **Modifier:**
      - `add = 10`
      - Set variable *"market_rating"* = 1
  - Remember this globally as target *"market_founder"*
  - **Pick a random owned planet:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 9999`
        - Has active modifier **Base Marketplace Competitiveness Rating: Weak** OR Has active modifier **Base Marketplace Competitiveness Rating: Adequate** OR Has active modifier **Base Marketplace Competitiveness Rating: Strong** OR Has active modifier **Boosted Marketplace Competitiveness Rating: Exceptional** OR Has active modifier **Boosted Marketplace Competitiveness Rating: Perfect**
    - Remember this globally as target *"market_founder_planet"*
  - Trigger event [action.99](https://www.stnewhorizons.org/ai/events/action.99.md)
- **Every Playable Country:**
  - **Where:**
    - Country flag *"market_nomination_eligible"* is set
  - **For every owned planet:**
    - **Where:**
      - Has active modifier **Base Marketplace Competitiveness Rating: Weak** OR Has active modifier **Base Marketplace Competitiveness Rating: Adequate** OR Has active modifier **Base Marketplace Competitiveness Rating: Strong** OR Has active modifier **Boosted Marketplace Competitiveness Rating: Exceptional** OR Has active modifier **Boosted Marketplace Competitiveness Rating: Perfect**
    - **If the following is true:**
      - **The planet:**
        - Has Carrier Flag: Boosted Once
    - **Then do:**
      - **The planet:**
        - Remove planet flag *"boosted_once"*
    - **If the following is true:**
      - **The planet:**
        - Has Carrier Flag: Boosted Twice
    - **Then do:**
      - **The planet:**
        - Remove planet flag *"boosted_twice"*
    - **If the following is true:**
      - Has active modifier **Base Marketplace Competitiveness Rating: Weak**
    - **Then do:**
      - Remove modifier **"Base Marketplace Competitiveness Rating: Weak"**
    - **Otherwise, if:**
      - Has active modifier **Base Marketplace Competitiveness Rating: Adequate**
    - **Then do:**
      - Remove modifier **"Base Marketplace Competitiveness Rating: Adequate"**
    - **Otherwise, if:**
      - Has active modifier **Base Marketplace Competitiveness Rating: Strong**
    - **Then do:**
      - Remove modifier **"Base Marketplace Competitiveness Rating: Strong"**
    - **Otherwise, if:**
      - Has active modifier **Boosted Marketplace Competitiveness Rating: Exceptional**
    - **Then do:**
      - Remove modifier **"Boosted Marketplace Competitiveness Rating: Exceptional"**
    - **Otherwise, if:**
      - Has active modifier **Boosted Marketplace Competitiveness Rating: Perfect**
    - **Then do:**
      - Remove modifier **"Boosted Marketplace Competitiveness Rating: Perfect"**

## Triggered By (1)

Events that fire this event:

- [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`)
- depth 1: [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`)
- depth 1: [`action.98`](https://www.stnewhorizons.org/ai/events/action.98.md) <- **this event**
- depth 2: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.99.md) (`action.99`)
- depth 3: [Galactic Market: Established in \[market_founder_planet.GetStarName\]](https://www.stnewhorizons.org/ai/events/action.104.md) (`action.104`)
- depth 4: [Galactic Market: Established](https://www.stnewhorizons.org/ai/events/action.101.md) (`action.101`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `market_founding_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_financial_instruments`
- **Source file:** `00_event_chains_3.txt`
- **Other events referring to it (2):** [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.96.md) (`action.96`), [Birth of the Galactic Market](https://www.stnewhorizons.org/ai/events/action.97.md) (`action.97`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
