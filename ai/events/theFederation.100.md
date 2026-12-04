# Research opportunities from member worlds

- **Type:** Event
- **ID:** `theFederation.100`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.100](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.100)

This entry is split into 2 parts. Parts: [1](https://www.stnewhorizons.org/ai/events/theFederation.100.md) | [2](https://www.stnewhorizons.org/ai/events/theFederation.100.part-2.md)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Research opportunities from member worlds (text key `theFederation.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

The unique perspectives offered by the many species within the Federation are its greatest strength. By investing Federation resources in special projects proposed by individual member worlds we can discover more together than we could apart.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - Remember this as target *"member_world_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"trill_symbiosis_commission"* is set
  - Remember this as target *"trill_symbiosis_commission"*

## Options (48)

1. Acamarian: Acamarian Clan Politics.
2. Andorian: Co-Efficient Phasers.
3. Andorian: Ushaan Legalisation.
4. Andorian: Talas-Class Andorian Cruiser.
5. Antedean: Pelagic Food Cultivation.
6. Antican: Pack Hunting.
7. Bajoran: Will of the Prophets.
8. Benzite: Benzite Efficiency.
9. Betazed: Betazed Empaths Trader Guild.
10. Bolian: Bolian Economics.
11. Bynar: Digital Duality.
12. Caitian: Feline Supplements.
13. Cardassian: Orbital High Command.
14. Cheronite: Commission on Political Traitors.
15. Deltan: Telepathic Pain Absorbtion.
16. Denobulan: Denobulan Xenology Department.
17. Ferengi: Commercial Enterprise.
18. Gorn: Monumental Hegemony.
19. Human: Pulse Cannons.
20. Klingon: Kahless and Lukara.
21. Kriosian and Valtese: Empathic Metamorphs.
22. Lissepian: Commercial Republic.
23. Lurian: Bank of Luria.
24. Orion: Pheromonal Negotiation.
25. Rigelian: Rigel Commerce Lobby.
26. Romulan: Imperial Bureaucracy.
27. Saurian: Lyaksti'kton Galactic Trading League.
28. Selay: Disrupting the Pack.
29. Sheliak: Peer-to-Peer Protocol Relay Stations.
30. Son'a: Plastic Surgeon Alliance.
31. Suliban: Cell Ship Modularity.
32. Talarian: Talarian War Games.
33. Tamarian: Mythological Dictionary.
34. Tellarite: Tellarite Force Field Techniques.
35. Tellarite: Gral-Class Tellarite Cruiser.
36. Trill: Trill Symbiosis Commission.
37. Valerian: Freeholds.
38. Vulcan: Vulcan Gravimetric Sensor Techniques.
39. Vulcan: Particle Phasers.
40. Vulcan: Vulcan Expeditionary Group.
41. Vulcan: T'Pol-Class Vulcan Cruiser.
42. Vulcan: Kiri Kin Tha Heavy Vulcan Explorer.
43. Xepolite: Guild Membership.
44. Xindi: Xenogenic Society.
45. Yridian: Yridian Information Network.
46. Zakdorn: Superior Strategy.
47. Pakled: Scavenging Guilds.
48. Back.

## Option 1 of 48: Acamarian: Acamarian Clan Politics.

Button text key: `theFederation.100.a`

**Tooltip:** *Unlocks the unique Acamarian technology: Acamarian Clan Politics* (key `theFederation.100.a.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Acamarian Clan Politics**
  - Has Tech Option: Acamarian Clan Politics
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"acamarian_sovereignty"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Acamarian Clan Politics**
  - Has Tech Option: Acamarian Clan Politics
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"acamarian_sovereignty"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Acamarian Clan Politics
- **Add Tech Progress:**
  - Tech: Acamarian Clan Politics
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 2 of 48: Andorian: Co-Efficient Phasers.

Button text key: `theFederation.100.b`

**Tooltip:** *Unlocks the unique Andorian technology: Co-Efficient Phasers* (key `theFederation.100.b.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Co-Efficient Phasers**
  - Has Tech Option: Co-Efficient Phasers
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Co-Efficient Phasers**
  - Has Tech Option: Co-Efficient Phasers
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Co-Efficient Phasers
- **Add Tech Progress:**
  - Tech: Co-Efficient Phasers
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 3 of 48: Andorian: Ushaan Legalisation.

Button text key: `theFederation.100.c`

**Tooltip:** *Unlocks the unique Andorian technology: Ushaan Legalisation* (key `theFederation.100.c.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Ushaan Legalisation**
  - Has Tech Option: Ushaan Legalisation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Ushaan Legalisation**
  - Has Tech Option: Ushaan Legalisation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Ushaan Legalisation
- **Add Tech Progress:**
  - Tech: Ushaan Legalisation
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 4 of 48: Andorian: Talas-Class Andorian Cruiser.

Button text key: `theFederation.100.d`

**Tooltip:** *Unlocks the unique Andorian technology: Talas-Class Andorian Cruiser* (key `theFederation.100.d.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Talas-Class Andorian Cruiser**
  - Has Tech Option: Talas-Class Andorian Cruiser
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Talas-Class Andorian Cruiser**
  - Has Tech Option: Talas-Class Andorian Cruiser
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"andorian_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Talas-Class Andorian Cruiser
- **Add Tech Progress:**
  - Tech: Talas-Class Andorian Cruiser
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 5 of 48: Antedean: Pelagic Food Cultivation.

Button text key: `theFederation.100.e`

**Tooltip:** *Unlocks the unique Antedean technology: Pelagic Food Cultivation* (key `theFederation.100.e.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pelagic Food Cultivation**
  - Has Tech Option: Pelagic Food Cultivation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"antedian_shoals"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pelagic Food Cultivation**
  - Has Tech Option: Pelagic Food Cultivation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"antedian_shoals"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Pelagic Food Cultivation
- **Add Tech Progress:**
  - Tech: Pelagic Food Cultivation
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 6 of 48: Antican: Pack Hunting.

Button text key: `theFederation.100.f`

**Tooltip:** *Unlocks the unique Antican technology: Pack Hunting* (key `theFederation.100.f.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pack Hunting**
  - Has Tech Option: Pack Hunting
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"antican_packs"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pack Hunting**
  - Has Tech Option: Pack Hunting
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"antican_packs"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Pack Hunting
- **Add Tech Progress:**
  - Tech: Pack Hunting
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 7 of 48: Bajoran: Will of the Prophets.

Button text key: `theFederation.100.g`

**Tooltip:** *Unlocks the unique Bajoran technology: Will of the Prophets* (key `theFederation.100.g.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Will of the Prophets**
  - Has Tech Option: Will of the Prophets
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bajoran_republic"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Will of the Prophets**
  - Has Tech Option: Will of the Prophets
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bajoran_republic"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Will of the Prophets
- **Add Tech Progress:**
  - Tech: Will of the Prophets
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 8 of 48: Benzite: Benzite Efficiency.

Button text key: `theFederation.100.h`

**Tooltip:** *Unlocks the unique Benzite technology: Benzite Efficiency* (key `theFederation.100.h.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Benzite Efficiency**
  - Has Tech Option: Benzite Efficiency
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"benzarian_commonwealth"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Benzite Efficiency**
  - Has Tech Option: Benzite Efficiency
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"benzarian_commonwealth"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Benzite Efficiency
- **Add Tech Progress:**
  - Tech: Benzite Efficiency
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 9 of 48: Betazed: Betazed Empaths Trader Guild.

Button text key: `theFederation.100.i`

**Tooltip:** *Unlocks the unique Betazoid technology: Betazed Empaths Trader Guild* (key `theFederation.100.i.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Betazed Empaths Trader Guild**
  - Has Tech Option: Betazed Empaths Trader Guild
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"betazoid_houses"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Betazed Empaths Trader Guild**
  - Has Tech Option: Betazed Empaths Trader Guild
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"betazoid_houses"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Betazed Empaths Trader Guild
- **Add Tech Progress:**
  - Tech: Betazed Empaths Trader Guild
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 10 of 48: Bolian: Bolian Economics.

Button text key: `theFederation.100.j`

**Tooltip:** *Unlocks the unique Bolian technology: Bolian Economics* (key `theFederation.100.j.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Bolian Economics**
  - Has Tech Option: Bolian Economics
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bolian_league"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Bolian Economics**
  - Has Tech Option: Bolian Economics
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bolian_league"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Bolian Economics
- **Add Tech Progress:**
  - Tech: Bolian Economics
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 11 of 48: Bynar: Digital Duality.

Button text key: `theFederation.100.k`

**Tooltip:** *Unlocks the unique Bynar technology: Digital Duality* (key `theFederation.100.k.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Digital Duality**
  - Has Tech Option: Digital Duality
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bynar_domains"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Digital Duality**
  - Has Tech Option: Digital Duality
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"bynar_domains"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Digital Duality
- **Add Tech Progress:**
  - Tech: Digital Duality
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 12 of 48: Caitian: Feline Supplements.

Button text key: `theFederation.100.l`

**Tooltip:** *Unlocks the unique Caitian technology: Feline Supplements* (key `theFederation.100.l.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Feline Supplements**
  - Has Tech Option: Feline Supplements
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"caitian_union"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Feline Supplements**
  - Has Tech Option: Feline Supplements
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"caitian_union"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Feline Supplements
- **Add Tech Progress:**
  - Tech: Feline Supplements
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 13 of 48: Cardassian: Orbital High Command.

Button text key: `theFederation.100.m`

**Tooltip:** *Unlocks the unique Cardassian technology: Orbital High Command* (key `theFederation.100.m.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Orbital High Command**
  - Has Tech Option: Orbital High Command
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"cardassian_union"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Orbital High Command**
  - Has Tech Option: Orbital High Command
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"cardassian_union"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Orbital High Command
- **Add Tech Progress:**
  - Tech: Orbital High Command
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 14 of 48: Cheronite: Commission on Political Traitors.

Button text key: `theFederation.100.n`

**Tooltip:** *Unlocks the unique Cheronite technology: Commission on Political Traitors* (key `theFederation.100.n.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commission on Political Traitors**
  - Has Tech Option: Commission on Political Traitors
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"cheronite_nation"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commission on Political Traitors**
  - Has Tech Option: Commission on Political Traitors
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"cheronite_nation"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Commission on Political Traitors
- **Add Tech Progress:**
  - Tech: Commission on Political Traitors
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 15 of 48: Deltan: Telepathic Pain Absorbtion.

Button text key: `theFederation.100.o`

**Tooltip:** *Unlocks the unique Deltan technology: Telepathic Pain Absorbtion* (key `theFederation.100.o.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Telepathic Pain Absorbtion**
  - Has Tech Option: Telepathic Pain Absorbtion
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"deltan_union"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Telepathic Pain Absorbtion**
  - Has Tech Option: Telepathic Pain Absorbtion
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"deltan_union"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Telepathic Pain Absorbtion
- **Add Tech Progress:**
  - Tech: Telepathic Pain Absorbtion
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 16 of 48: Denobulan: Denobulan Xenology Department.

Button text key: `theFederation.100.p`

**Tooltip:** *Unlocks the unique Denobulan technology: Denobulan Xenology Department* (key `theFederation.100.p.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Denobulan Xenology Department**
  - Has Tech Option: Denobulan Xenology Department
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"denobulan_unity"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Denobulan Xenology Department**
  - Has Tech Option: Denobulan Xenology Department
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"denobulan_unity"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Denobulan Xenology Department
- **Add Tech Progress:**
  - Tech: Denobulan Xenology Department
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 17 of 48: Ferengi: Commercial Enterprise.

Button text key: `theFederation.100.q`

**Tooltip:** *Unlocks the unique Ferengi technology: Commercial Enterprise* (key `theFederation.100.q.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commercial Enterprise**
  - Has Tech Option: Commercial Enterprise
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"ferengi_alliance"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commercial Enterprise**
  - Has Tech Option: Commercial Enterprise
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"ferengi_alliance"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Commercial Enterprise
- **Add Tech Progress:**
  - Tech: Commercial Enterprise
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 18 of 48: Gorn: Monumental Hegemony.

Button text key: `theFederation.100.r`

**Tooltip:** *Unlocks the unique Gorn technology: Monumental Hegemony* (key `theFederation.100.r.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Monumental Hegemony**
  - Has Tech Option: Monumental Hegemony
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"gorn_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Monumental Hegemony**
  - Has Tech Option: Monumental Hegemony
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"gorn_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Monumental Hegemony
- **Add Tech Progress:**
  - Tech: Monumental Hegemony
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 19 of 48: Human: Pulse Cannons.

Button text key: `theFederation.100.s`

**Tooltip:** *Unlocks the unique Human technology: Pulse Cannons* (key `theFederation.100.s.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pulse Cannons**
  - Has Tech Option: Pulse Cannons
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Is United Earth Ufp: **yes**

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pulse Cannons**
  - Has Tech Option: Pulse Cannons
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Is United Earth Ufp: **yes**

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Pulse Cannons
- **Add Tech Progress:**
  - Tech: Pulse Cannons
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 20 of 48: Klingon: Kahless and Lukara.

Button text key: `theFederation.100.u`

**Tooltip:** *Unlocks the unique Klingon technology: Kahless and Lukara* (key `theFederation.100.u.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Kahless and Lukara**
  - Has Tech Option: Kahless and Lukara
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"klingon_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Kahless and Lukara**
  - Has Tech Option: Kahless and Lukara
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"klingon_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Kahless and Lukara
- **Add Tech Progress:**
  - Tech: Kahless and Lukara
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 21 of 48: Kriosian and Valtese: Empathic Metamorphs.

Button text key: `theFederation.100.v`

**Tooltip:** *Unlocks the unique Kriosian and Valtese technology: Empathic Metamorphs* (key `theFederation.100.v.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Empathic Metamorphs**
  - Has Tech Option: Empathic Metamorphs
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"valtese_senate"* is set
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"krios_dynasties"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Empathic Metamorphs**
  - Has Tech Option: Empathic Metamorphs
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"valtese_senate"* is set
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"krios_dynasties"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Empathic Metamorphs
- **Add Tech Progress:**
  - Tech: Empathic Metamorphs
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 22 of 48: Lissepian: Commercial Republic.

Button text key: `theFederation.100.w`

**Tooltip:** *Unlocks the unique Lissepian technology: Commercial Republic* (key `theFederation.100.w.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commercial Republic**
  - Has Tech Option: Commercial Republic
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"lissepian_parliaments"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Commercial Republic**
  - Has Tech Option: Commercial Republic
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"lissepian_parliaments"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Commercial Republic
- **Add Tech Progress:**
  - Tech: Commercial Republic
  - +0.1 Progress

## Option 23 of 48: Lurian: Bank of Luria.

Button text key: `theFederation.100.x`

**Tooltip:** *Unlocks the unique Lurian technology: Bank of Luria* (key `theFederation.100.x.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Bank of Luria**
  - Has Tech Option: Bank of Luria
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"lurian_principality"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Bank of Luria**
  - Has Tech Option: Bank of Luria
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"lurian_principality"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Bank of Luria
- **Add Tech Progress:**
  - Tech: Bank of Luria
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 24 of 48: Orion: Pheromonal Negotiation.

Button text key: `theFederation.100.y`

**Tooltip:** *Unlocks the unique Orion technology: Pheromonal Negotiation* (key `theFederation.100.y.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pheromonal Negotiation**
  - Has Tech Option: Pheromonal Negotiation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"orion_free_states"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Pheromonal Negotiation**
  - Has Tech Option: Pheromonal Negotiation
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"orion_free_states"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Pheromonal Negotiation
- **Add Tech Progress:**
  - Tech: Pheromonal Negotiation
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 25 of 48: Rigelian: Rigel Commerce Lobby.

Button text key: `theFederation.100.z`

**Tooltip:** *Unlocks the unique Rigelian technology: Rigel Commerce Lobby* (key `theFederation.100.z.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Rigel Commerce Lobby**
  - Has Tech Option: Rigel Commerce Lobby
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"rigellian_consortium"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Rigel Commerce Lobby**
  - Has Tech Option: Rigel Commerce Lobby
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"rigellian_consortium"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Rigel Commerce Lobby
- **Add Tech Progress:**
  - Tech: Rigel Commerce Lobby
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 26 of 48: Romulan: Imperial Bureaucracy.

Button text key: `theFederation.100.aa`

**Tooltip:** *Unlocks the unique Romulan technology: Imperial Bureaucracy* (key `theFederation.100.aa.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Imperial Bureaucracy**
  - Has Tech Option: Imperial Bureaucracy
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"romulan_star_empire"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Imperial Bureaucracy**
  - Has Tech Option: Imperial Bureaucracy
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"romulan_star_empire"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Imperial Bureaucracy
- **Add Tech Progress:**
  - Tech: Imperial Bureaucracy
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 27 of 48: Saurian: Lyaksti'kton Galactic Trading League.

Button text key: `theFederation.100.ab`

**Tooltip:** *Unlocks the unique Saurian technology: Lyaksti'kton Galactic Trading League* (key `theFederation.100.ab.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Lyaksti'kton Galactic Trading League**
  - Has Tech Option: Lyaksti'kton Galactic Trading League
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"saurian_league"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Lyaksti'kton Galactic Trading League**
  - Has Tech Option: Lyaksti'kton Galactic Trading League
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"saurian_league"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Lyaksti'kton Galactic Trading League
- **Add Tech Progress:**
  - Tech: Lyaksti'kton Galactic Trading League
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 28 of 48: Selay: Disrupting the Pack.

Button text key: `theFederation.100.ac`

**Tooltip:** *Unlocks the unique Selay technology: Disrupting the Pack* (key `theFederation.100.ac.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Disrupting the Pack**
  - Has Tech Option: Disrupting the Pack
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"selay_clutches"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Disrupting the Pack**
  - Has Tech Option: Disrupting the Pack
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"selay_clutches"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Disrupting the Pack
- **Add Tech Progress:**
  - Tech: Disrupting the Pack
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 29 of 48: Sheliak: Peer-to-Peer Protocol Relay Stations.

Button text key: `theFederation.100.ad`

**Tooltip:** *Unlocks the unique Sheliak technology: Peer-to-Peer Protocol Relay Stations* (key `theFederation.100.ad.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Peer-to-Peer Protocol Relay Stations**
  - Has Tech Option: Peer-to-Peer Protocol Relay Stations
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"sheliak_corporate"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Peer-to-Peer Protocol Relay Stations**
  - Has Tech Option: Peer-to-Peer Protocol Relay Stations
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"sheliak_corporate"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Peer-to-Peer Protocol Relay Stations
- **Add Tech Progress:**
  - Tech: Peer-to-Peer Protocol Relay Stations
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 30 of 48: Son'a: Plastic Surgeon Alliance.

Button text key: `theFederation.100.ae`

**Tooltip:** *Unlocks the unique Son'a technology: Plastic Surgeon Alliance* (key `theFederation.100.ae.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Plastic Surgeon Alliance**
  - Has Tech Option: Plastic Surgeon Alliance
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"sona_command"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Plastic Surgeon Alliance**
  - Has Tech Option: Plastic Surgeon Alliance
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"sona_command"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Plastic Surgeon Alliance
- **Add Tech Progress:**
  - Tech: Plastic Surgeon Alliance
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 31 of 48: Suliban: Cell Ship Modularity.

Button text key: `theFederation.100.af`

**Tooltip:** *Unlocks the unique Suliban technology: Cell Ship Modularity* (key `theFederation.100.af.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Cell Ship Modularity**
  - Has Tech Option: Cell Ship Modularity
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"suliban_cabal"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Cell Ship Modularity**
  - Has Tech Option: Cell Ship Modularity
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"suliban_cabal"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Add Research Option: Cell Ship Modularity
- **Add Tech Progress:**
  - Tech: Cell Ship Modularity
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`

## Option 32 of 48: Talarian: Talarian War Games.

Button text key: `theFederation.100.ag`

**Tooltip:** *Unlocks the unique Talarian technology: Talarian War Games* (key `theFederation.100.ag.tooltip`)

### Requires

The option can only be picked if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Talarian War Games**
  - Has Tech Option: Talarian War Games
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"talarian_republic"* is set

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Influence
  - Amount: more than 24
- **None of these:**
  - Has researched **Talarian War Games**
  - Has Tech Option: Talarian War Games
- **For any country where:**
  - Country type is **Ufp Member World**
  - Is a subject/vassal
  - **The root scope:**
    - Is Overlord To: Prev
  - Country flag *"talarian_republic"* is set

### Effects

- Tiny Fixed Influence Cost: **yes**
- Set country flag *"talarian_members_of_ufp"*
- Add Research Option: Talarian War Games
- **Add Tech Progress:**
  - Tech: Talarian War Games
  - +0.1 Progress
- Set country flag *"member_world_research_cooldown"* (360 days)

### Flags set

`member_world_research_cooldown`, `talarian_members_of_ufp`

Parts: [1](https://www.stnewhorizons.org/ai/events/theFederation.100.md) | [2](https://www.stnewhorizons.org/ai/events/theFederation.100.part-2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
