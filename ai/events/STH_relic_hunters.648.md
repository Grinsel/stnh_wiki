# Auction Concluded

- **Type:** Event
- **ID:** `STH_relic_hunters.648`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.648](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.648)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Auction Concluded (text key `STH_relic_hunters.relic_auction.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. The \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\] people are grateful for the return of their heritage! This auction has improved our influence in the financial world, as well as making a tidy profit!

**Condition** (this text is used if):

- **Not:** Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country cultural owner" exists

## Description variant 2 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. This auction has improved our influence in the financial world, as well as making a tidy profit!

**Condition** (this text is used if):

- **Not:** Target "STH relic hunters broker country" exists
- **Not:** Target "STH relic hunters cultural owner country" exists
- Target "STH relic hunters winning bidder country" exists

## Description variant 3 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. The \[STH_relic_hunters_cultural_owner_country.GetName\] have learned of the auction and are angered at the sale of their cultural heritage (and of being outbid)! This auction has improved our influence in the financial world, as well as making a tidy profit!

**Condition** (this text is used if):

- **Not:** Target "STH relic hunters broker country" exists
- Target "STH relic hunters cultural owner country" exists
- Target "STH relic hunters winning bidder country" exists

## Description variant 4 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. The \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\] people are grateful for the return of their heritage! This auction has improved the influence of the \[STH_relic_hunters_broker_country.GetName\] in the financial world, as well as making them a tidy profit.

**Condition** (this text is used if):

- Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country cultural owner" exists

## Description variant 5 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. This auction has improved the influence of the \[STH_relic_hunters_broker_country.GetName\] in the financial world, as well as making them a tidy profit.

**Condition** (this text is used if):

- Target "STH relic hunters broker country" exists
- **Not:** Target "STH relic hunters cultural owner country" exists
- Target "STH relic hunters winning bidder country" exists

## Description variant 6 of 6

The auction has concluded! The \[STH_relic_hunters_winning_bidder_country.GetName\] is now the proud owner of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\]. The \[STH_relic_hunters_cultural_owner_country.GetName\] have learned of the auction and are angered at the sale of their cultural heritage(and of being outbid)! This auction has improved the influence of the \[STH_relic_hunters_broker_country.GetName\] in the financial world, as well as making them a tidy profit.

**Condition** (this text is used if):

- Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country" exists
- Target "STH relic hunters cultural owner country" exists

## Options (6)

1. This has been very profitable for us, and good for the \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\]!
2. This has been very profitable for us!
3. This has been very profitable! The \[STH_relic_hunters_cultural_owner_country.GetName\] should have bid higher.
4. Excellent, and good for the \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\]!
5. Excellent!
6. Good that we got rid of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\] then...

## Option 1 of 6: This has been very profitable for us, and good for the \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\]!

Button text key: `STH_relic_hunters.relic_auction.nobroker_relic_returned`

### Shows if

The option is only shown if:

- **Not:** Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country cultural owner" exists

### Effects

- **Target "STH relic hunters winning bidder country cultural owner":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
  - Apply opinion modifier *"opinion_allowed_heritage_recovery"* towards Target "STH relic hunters selling country"
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact
- Large Fixed Influence Reward: **yes**
- Large Scaling Unity Reward: **yes**
- Small Scaling Latinum Reward: **yes**

## Option 2 of 6: This has been very profitable for us!

Button text key: `STH_relic_hunters.relic_auction.nobroker_relic_bought`

### Shows if

The option is only shown if:

- **Not:** Target "STH relic hunters broker country" exists
- **Not:** Target "STH relic hunters cultural owner country" exists
- Target "STH relic hunters winning bidder country" exists

### Effects

- **Target "STH relic hunters winning bidder country":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact
- Large Fixed Influence Reward: **yes**
- Large Scaling Unity Reward: **yes**
- Small Scaling Latinum Reward: **yes**

## Option 3 of 6: This has been very profitable! The \[STH_relic_hunters_cultural_owner_country.GetName\] should have bid higher.

Button text key: `STH_relic_hunters.relic_auction.nobroker_relic_bought_owner_angry`

### Shows if

The option is only shown if:

- **Not:** Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country" exists
- Target "STH relic hunters cultural owner country" exists

### Effects

- **Target "STH relic hunters winning bidder country":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact
- Large Fixed Influence Reward: **yes**
- Large Scaling Unity Reward: **yes**
- Small Scaling Latinum Reward: **yes**
- **Target "STH relic hunters cultural owner country":**
  - Set country flag *"STH_relic_hunters_relic_thief_known"*
  - Apply opinion modifier *"opinion_sold_off_heritage"* towards Target "STH relic hunters selling country"
  - Apply opinion modifier *"opinion_sold_off_heritage"* towards Target "STH relic hunters winning bidder country"

### Flags set

`STH_relic_hunters_relic_thief_known`

## Option 4 of 6: Excellent, and good for the \[STH_relic_hunters_winning_bidder_country_cultural_owner.GetSpeciesNamePlural\]!

Button text key: `STH_relic_hunters.relic_auction.hasbroker_relic_returned`

### Shows if

The option is only shown if:

- Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country cultural owner" exists

### Effects

- **Target "STH relic hunters winning bidder country cultural owner":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
  - Apply opinion modifier *"opinion_allowed_heritage_recovery"* towards Target "STH relic hunters selling country"
  - Apply opinion modifier *"opinion_allowed_heritage_recovery"* towards Target "STH relic hunters broker country"
- **Target "STH relic hunters broker country":**
  - Large Fixed Influence Reward: **yes**
  - Large Scaling Unity Reward: **yes**
  - Small Scaling Latinum Reward: **yes**
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact

## Option 5 of 6: Excellent!

Button text key: `STH_relic_hunters.relic_auction.hasbroker_relic_bought`

### Shows if

The option is only shown if:

- Target "STH relic hunters broker country" exists
- **Not:** Target "STH relic hunters cultural owner country" exists
- Target "STH relic hunters winning bidder country" exists

### Effects

- **Target "STH relic hunters winning bidder country":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
- **Target "STH relic hunters broker country":**
  - Large Fixed Influence Reward: **yes**
  - Large Scaling Unity Reward: **yes**
  - Small Scaling Latinum Reward: **yes**
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact

## Option 6 of 6: Good that we got rid of the \[STH_relic_hunters_selling_country.GetAuctionedRelicName\] then...

Button text key: `STH_relic_hunters.relic_auction.hasbroker_relic_bought_owner_angry`

### Shows if

The option is only shown if:

- Target "STH relic hunters broker country" exists
- Target "STH relic hunters winning bidder country" exists
- Target "STH relic hunters cultural owner country" exists

### Effects

- **Target "STH relic hunters winning bidder country":**
  - Gain Latinum -100
  - Add Relic: A memento from humanity's First Contact
- **Target "STH relic hunters broker country":**
  - Large Fixed Influence Reward: **yes**
  - Large Scaling Unity Reward: **yes**
  - Small Scaling Latinum Reward: **yes**
- Gain Latinum +100
- Remove Relic: A memento from humanity's First Contact
- **Target "STH relic hunters cultural owner country":**
  - Set country flag *"STH_relic_hunters_relic_thief_known"*
  - Apply opinion modifier *"opinion_sold_off_heritage"* towards Target "STH relic hunters selling country"
  - Apply opinion modifier *"opinion_sold_off_heritage"* towards Target "STH relic hunters winning bidder country"
  - Apply opinion modifier *"opinion_sold_off_heritage"* towards Target "STH relic hunters broker country"

### Flags set

`STH_relic_hunters_relic_thief_known`

## Triggered By (1)

Events that fire this event:

- [`STH_relic_hunters.647`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 54 events linked by triggering. Chain start: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Auctioning A Relic](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.600.md) (`STH_relic_hunters.600`)
- depth 1: [`STH_relic_hunters.647`](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.647.md)
- depth 2: [Auction Concluded](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.648.md) (`STH_relic_hunters.648`) <- **this event**

## Flags set by this event

`STH_relic_hunters_relic_thief_known`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
