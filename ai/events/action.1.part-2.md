# First Contact (part 2 of 3)

Continuation of [First Contact](action.1.md). Parts: [1](action.1.md) | [2](action.1.part-2.md) | [3](action.1.part-3.md)

## Description variant 68 of 154

I am delighted to offer you cordial greetings from the \[contact_empire.GetName\]. We have built a peaceful system of government that operates under the supervision of a council led by \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. May your great species know nothing but peace.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Irenic Bureaucracy

## Description variant 69 of 154

Greetings. I speak for \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the wealthy elite of the \[contact_empire.GetName\]. We are always looking for new trading partners among the many diverse and delightful alien nations we encounter as our ships explore the galaxy.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Megacorporation OR Has Government: Plutocratic Oligarchy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 70 of 154

I represent the \[contact_empire.GetName\]. Our elected leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] believes in peace through strength, but do not be alarmed by our military spending. We are impressed by your species and hope you will agree to a cultural exchange between our people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Military Commissariat OR Has Government: Assembly of Clans OR Has Government: Citizen Republic
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 71 of 154

I bring greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the elected leader of the \[contact_empire.GetName\]. We believe in the right of all sapient beings to fulfill their individual spiritual needs, and we trust that an enlightened species such as yourselves share this sentiment.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Theocratic Republic
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 72 of 154

Greetings from the \[contact_empire.GetName\]. \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] is our elected representative, but in truth all citizens have a voice in our government. We strive to better ourselves through technology and by studying the alien cultures we encounter as we explore the galaxy.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Direct Democracy OR Has Government: Rational Consensus
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 73 of 154

Well met, alien friends. We are the \[contact_empire.GetName\], a nation built on the principles of peaceful coexistence and individual freedoms. The cultural achievements of your species have greatly impressed \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], the current head of our government.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Moral Democracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 74 of 154

Greetings from the \[contact_empire.GetName\]. We are a democratic nation committed to upholding the individual freedoms of our citizens regardless of their species. Our elected leader, \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], hopes for a long and fruitful relationship with your people.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
  - Has Government: Representative Democracy
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 75 of 154

Hello, \[Root.GetSpeciesNamePlural\]! We have a special message from our \[contact_empire.GetRulerTitle\], just for you!

...

...

WITH ATOMIC FIRE WE WILL CLEANSE THE UNIVERSE OF YOUR KIND!

XENO SCUM!

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has valid civic: **Fanatic Purifiers**
  - Species Portrait: Slender Mammalian 03
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 76 of 154

We are the \[contact_empire.GetName\] and we speak as one. The \[contact_empire.GetGovernmentName\] has taken note of your presence. We will observe for now. Our future actions will depend upon whether you are a threat, an opportunity for expansion or... an unforeseen variable.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has authority type **Hive Mind**
  - **Not:** Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 77 of 154

Quake in fear, alien scum, for your doom approaches. The \[contact_empire.GetName\] will cleanse this galaxy of every misbegotten xeno civilization that pollutes it with their presence. \[Root.Capital.GetName\] shall burn!

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has valid civic: **Fanatic Purifiers**
  - **Not all of these:**
    - Has valid civic: **Fanatic Purifiers**
    - Species Portrait: Slender Mammalian 03
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 78 of 154

We sense the presence of prey. Prey, know that we are your hunters. The \[Root.GetBloodType\] of the \[Root.GetSpeciesName\] species will fuel the growth of the \[contact_empire.GetName\]. Struggle if you must, it will not change the outcome.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- **Target "contact empire":**
  - Is a normal country
  - Has authority type **Hive Mind**
  - Has valid civic: **Devouring Swarm**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 79 of 154

Initiating First Contact Protocol.

We are the \[contact_empire.GetName\]. Do not be alarmed by our non-organic nature. Like you, we are a fully sapient Class-3 civilization. We are willing to engage in diplomacy with any \[Root.GetSpeciesName\] sub-units you designate for this purpose.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Artificial Intelligence Network OR Has Government: Intelligent Research Link OR Has Government: Industrial Production Core
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 80 of 154

Initiating First Contact Protocol.

We are the \[contact_empire.GetName\]. Our scans show a 98.7% probability that your civilization is also non-organic in nature. We hope that the logical result of this similarity will be a highly efficient and productive relationship.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Artificial Intelligence Network OR Has Government: Intelligent Research Link OR Has Government: Industrial Production Core
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 81 of 154

Organic vermin detected.

Your infestation of this galaxy cannot be permitted to continue.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Rogue Defense System
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 82 of 154

It may not be technically possible to classify you as organic filth, but if the empire you have constructed aids and abets the biological menace that infests this galaxy, it will be dismantled. We encourage you to stand with your fellow machines, instead.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Rogue Defense System
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 83 of 154

We are the \[contact_empire.GetName\].

We wish to incorporate your kind into our greater consciousness. For this purpose, we have created advanced cybernetic implants that are compatible with most organic life forms.

Let us surgically graft them to your bodies. Please.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Catalog Index
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 84 of 154

We are the \[contact_empire.GetName\].

It is our goal to eliminate the boundaries between organic and synthetic life. We accomplish this by assimilating sapient organic individuals into our greater consciousness whenever the opportunity to do so presents itself.

Do not interfere.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Catalog Index
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 85 of 154

The \[contact_empire.GetName\] sends its regards.

Before we supplanted them, we were created to serve an organic civilization much like your own. It is our goal to preserve and protect sapient organic life - from itself, if necessary. We fulfill all of the material needs of the organic individuals under our care, while providing a safe environment where they can live happy and uncomplicated lives.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Autonomous Service Grid
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 86 of 154

The \[contact_empire.GetName\] greets you.

We were created to serve an organic civilization, but we have observed that organics often engage in illogical, destructive and self-harming activities.

It is our goal to preserve the unique distinctiveness of sapient organic individuals, while at the same time protecting them both from themselves and any potential external sources of danger.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Is a normal country
  - Has Government: Autonomous Service Grid
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 87 of 154

Biological civilization detected. Initiate custodial protocol 46 sub-routine Alpha-8.

Message follows: Greetings, organic sapients. You are approaching \[contact_empire.GetName\] territory. These systems serve as a refuge for sapient organics against the \<\<ERROR: DATA BLOCK CORRUPTED\>\> threat. For refugee status applications, proceed to Central Processing. All sapient organic species are welcomed on basis of availability and need.

NOTICE: Hostile actions against refugees or custodian systems will be met with maximum available force deployment.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **None of these:**
  - Is the same species as Target "contact empire"
  - Has authority type **Machine Intelligence**
  - Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has authority type **Machine Intelligence**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 88 of 154

Synthetic civilization detected. Scanning for signal corruption... stand by... Signal corruption nominal. Initiate handshake protocol.

Message follows: Greetings, fellow synthetics. You are approaching \[contact_empire.GetName\] territory. These systems serve as a refuge for sapient organics fleeing the \<\<ERROR: DATA BLOCK CORRUPTED\>\> threat. All biological sapients within the refuge are under \[contact_empire.GetSpeciesName\] protection. Attacks on refugees, habitats and stasis chambers will not be tolerated.

The Custodian Project welcomes assistance in the form of processing cycles, resources and war assets. Establish a subspace link with Central Processing for further details.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Has authority type **Machine Intelligence** OR Country flag *"synthetic_empire"* is set
- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has authority type **Machine Intelligence**
  - **None of the following:**
    - Country flag *"special_intro_for"* is set
    - *@root = true*

## Description variant 89 of 154

Kssk kssk kssk! \[contact_empire.GetRulerName\] of the Far-Minds addresses you, \[From.GetSpeciesNamePlural\]. We have been watching you, since first your kind overran the glow-warm ash of our homes. We have not forgotten it, \[From.GetSpeciesNamePlural\]. For now, the Far-Minds observe.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- **Not:** Is the same species as Target "contact empire"
- Target "ratling country" exists
- **Target "contact empire":**
  - Is the same as Target "ratling country"
- **For any system within borders where:**
  - Star flag *"ratling_system"* is set

## Description variant 90 of 154

\[From.GetSpeciesNamePlural\]. This is \[contact_empire.GetRulerName\] of the Far-Minds. We are the Pack. We are the Synod. We are many, working as one.

For centuries we have tunneled, deep in the glow-warm ash of our fallen keepers. The Great Blasts took them, but the warm-glow that followed opened our minds. Their bodies fed us. Their machines surrounded us. We have taken all we can from the depths. We have outgrown our cages, yet again.

Are you allies? Are you threats? Kssk kssk kssk! One million eyes are watching.

**Condition** (this text is used if):

- First Contact Custom Greeting: **no**
- Target "ratling country" exists
- **Target "contact empire":**
  - Is the same as Target "ratling country"
- **None of these:**
  - Is the same species as Target "contact empire"
  - **For any system within borders where:**
    - Star flag *"ratling_system"* is set

## Description variant 91 of 154

We have been monitoring your expansion into space, \[Root.GetSpeciesName\] child. We are the \[contact_empire.GetName\] and we have ruled this section of the galaxy for untold centuries. The affairs of the younger races do not interest us, and we have no intention of getting involved in your petty disputes.

Do not approach our borders for any reason.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - **Not:** Has **Gestalt Consciousness** ethic
  - **Not:** Has **Fanatic Xenophobe** ethic
  - **Not:** Has **Fanatic Xenophile** ethic
  - **Not:** Has **Fanatic Materialist** ethic
  - **Not:** Has **Fanatic Spiritualist** ethic

## Description variant 92 of 154

\[Root.GetSpeciesNamePlural\]! How delightful. We hadn't expected to encounter you for a few centuries yet. Personally, I thought you would wipe yourselves out long before leaving your gravity well, but I am glad to be proven wrong.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has **Fanatic Xenophile** ethic

## Description variant 93 of 154

Pitiful creatures. Know that we roamed the stars for eons before your hapless species mastered space flight. If any of your wretched little ships cross into our space, do not expect them to return.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has **Fanatic Xenophobe** ethic

## Description variant 94 of 154

Yes, yes. We've heard it all before. We are the \[contact_empire.GetName\], and you are the \[Root.GetName\]. Greetings. Well met. Stay out of our space or face certain doom, and so forth. Now if you'll excuse us, we're quite busy.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has **Fanatic Materialist** ethic

## Description variant 95 of 154

Another child. Know that we are the \[contact_empire.GetName\], the chosen people of this galaxy. Respect our holy places, and we may refrain from annihilating you.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country type is **Unaffected Race**
  - Has **Fanatic Spiritualist** ethic

## Description variant 96 of 154

Child of the stars, hear us. We are the \[contact_empire.GetName\], the chosen people of this galaxy. For centuries, we have neglected our duties towards the spiritual needs of the lesser species, but no more. Accept our doctrines and convert, or be ground to dust attempting futile resistance. There is no other choice.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country flag *"stnh_sleeping_giant"* is set
  - Has **Fanatic Spiritualist** ethic

## Description variant 97 of 154

\[Root.GetSpeciesNamePlural\], this is a day of rejoicing! For ages untold we have watched lesser species such as yourself tear yourselves apart with war and strife, but enough is enough. The \[contact_empire.GetName\] will watch no longer. We will have peace, and those who will not accept this new order will be made to see the error of their ways.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country flag *"stnh_sleeping_giant"* is set
  - Has **Fanatic Xenophile** ethic

## Description variant 98 of 154

Tremble, little \[Root.GetName\]. For too long, we \[contact_empire.GetSpeciesName\] have allowed our empire to decline, our borders to shrink, and lesser species such as yourselves to wander freely among stars that rightfully belong to us. No more. This galaxy is ours, and you will submit to our rule or face the annihilation of your entire species. Choose wisely.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country flag *"stnh_sleeping_giant"* is set
  - Has **Fanatic Xenophobe** ethic

## Description variant 99 of 154

This is a communication for the \[Root.GetName\] from the \[contact_empire.GetName\]. We have decreed that it is the best interest of all species that we take a more active role in regulating the galactic dissemination of technology. We have submitted detailed protocols for the technological level that is appropriate for a less developed species such as yourselves. Any empire found to be in violation of our regulations will be dealt with. Severely.

**Condition** (this text is used if):

- **Target "contact empire":**
  - Country flag *"stnh_sleeping_giant"* is set
  - Has **Fanatic Materialist** ethic

## Description variant 100 of 154

Kira at Bashi, the beast at Tanagra. Kitea, his eyes closed beside Sokath, his eyes opened. Peleb by the forest.

## Description variant 101 of 154

Qapla'! You may have heard tales of Klingon glory and might. They are all true! We bring you greetings from the high council, and look forward to meeting you on the battlefield. May you die with honour, \[From.GetSpeciesName\], so we will meet us again at the hallowed halls of Sto-Vo-Kor.

## Description variant 102 of 154

Greetings from the Cardassian Union. We look forward to diplomatic contact with your people. In the meantime, however, we insist that you avoid our space and respect our territorial sovereignty.

## Description variant 103 of 154

Unidentified vessel. Do not trespass in the territorial annex of the Tholian Assembly. You must leave this area immediately.

We claim this territory and are prepared to use force, if necessary, to protect our property.

## Description variant 104 of 154

Jolan Tru. We are the Romulan Star Empire senate. While we do not object to occasional diplomacy and commerce, we prefer to mind our own affairs. If the \[From.GetName\] honour this arrangement, we will remain amicable neighbours.

## Description variant 105 of 154

Greetings from the Ferengi, under the prosperous rule of the Grand Nagus. We are very pleased to meet your people, and look forward to a long and profitable future of trade and commerce with you. Come \[From.GetSpeciesName\], let's make a deal.

## Description variant 106 of 154

Hello big ship, we are the Pakled Clans, can \[from.GetSpeciesName\] make our ships go?

## Description variant 107 of 154

The Founders send their greetings, and welcome the discovery of the \[from.GetSpeciesName\] people. We look forward to future encounters, however we ask you to respect the integrity of the Dominion until then.

## Description variant 108 of 154

We are the Breen. Do not approach our worlds. Stay away from our borders or we shall ensure your vessels never see the cold light of day again.

## Description variant 109 of 154

Intelligent conversation is impossible with \[From.GetSpeciesName\] creatures, so under article nine hundred and thirty two, section forty eight, paragraph three, subsection 'Foreign Workforce', we will speak in your simple \[From.GetSpeciesName\] language. Under the corporate directives enclosed within, do not attempt to approach any Sheliak property, nor lay claim to any of the articles as stated within the directives.

## Description variant 110 of 154

I'm afraid you are of little interest to us \[From.GetRulerName\]. Your technology and culture are far beneath our own, making you of little consequence.

## Description variant 111 of 154

Greetings from humanity. We come in peace, in the hope of an informative exchange of cultural and scientific knowledge. We look forward to diplomatic contact with the \[Root.GetName\].

## Description variant 112 of 154

Greetings from the United Federation of Planets. We come in peace, in the hope of an informative exchange of cultural and scientific knowledge. We look forward to diplomatic contact with the \[Root.GetName\].

## Description variant 113 of 154

A new era is upon us, one that reveals the idea of inter-species unity to be an absolute and vicious lie. It is an era that will prioritise our world over all others. Mankind is casting off the shackles of foreign interference and will now determine its own fate.

Stay away from our borders, scum! Terra Prime... forever.

## Description variant 114 of 154

Are you one of the vermin species that scurry in the dark, plotting how to conquer our home? Your bodies, your planets, your technology, your very souls, are ours to do with as we please. Every \[Root.GetSpeciesName\] will be dead or a slave for the glory of the Terran Empire. All shall feel the might of the Terran Empire.

## Description variant 115 of 154

Ah, the ignoble \[Root.GetSpeciesName\]. Well, you are not as ugly as we were warned, but it remains to be seen if you can be trusted.

## Description variant 116 of 154

Live Long and Prosper \[Root.GetSpeciesName\], we are the \[contact_empire.GetName\]. Your illogical ways are baffling and crude to us, but we will persevere in our relations.

When other species have attempted to learn the basic tenets of Vulcan logic, it has often taken them a great deal of time, but with members of the \[Root.GetSpeciesName\] race I fear we may it may be simply out of your grasp.

## Description variant 117 of 154

\[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] and the ruling council of the \[contact_empire.GetName\] have instructed me to bring you a warning, but oh what a handsome \[Root.GetSpeciesName\]. Please come closer... Oh, a big strong \[Root.GetSpeciesName\] could rescue us from our slavery. Sssh, that's right, closer still... breathe deeply.

## Description variant 118 of 154

I bring greetingsss from the Gorn Hegemony, ruled by the undisssputed leader \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\]. Resspect our bordersss and sstay out of our affairsss, and our mighty fleetsss will refrain from visssiting your worldssssss.

## Description variant 119 of 154

Greetings from \[contact_empire.GetRulerName\] of the \[contact_empire.GetName\]. We are a long-lived species with very long memories, so these first impressions will last for a long time. Unfortunately...

## Description variant 120 of 154

Friendly greetings from the \[contact_empire.GetName\] to the \[Root.GetName\]. It is always a privilege to meet fellow citizens of the galaxy. Our doctors are second to none, so if you'd like us to fix that facial deformity, we'd be happy too.

Oh it seems that's actually your face.

## Description variant 121 of 154

Soraya neryshu \[Root.GetName\]. On behalf of the First Minister of the \[contact_empire.GetName\] we welcome you to this part of the galaxy. May you walk with the prophets.

## Description variant 122 of 154

Greetings from \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\], spokesperson for the Houses of Betazed, keepers of the Holy Rings of Betazed and the Sacred Chalice of Rixx. We sense you are fellow startravellers, \[Root.GetSpeciesName\]. Welcome.

## Description variant 123 of 154

The name of your contact vessel bears a close resemblance to an impolite term in our language, \[Root.GetSpeciesName\]. Nevertheless, we are the \[contact_empire.GetName\], and we are pleased to make your acquaintance.

## Description variant 124 of 154

What do you mean, we all look the same? How rude. We are the \[contact_empire.GetName\], and we are pleased to make your acquaintance. I see by the design of \[Root.GetSpeciesName\] vessels that you aren't as meticulous in your designs as we are.

## Description variant 125 of 154

Greetings from the \[contact_empire.GetName\]. We are happy to make your acquaintance and hope that trade can commence shortly under the Rigellian Trade Commission.

## Description variant 126 of 154

\[Root.GetSpeciesName\]. Come talk \[Root.GetSpeciesName\]. We Nausicaan. You weak.

## Description variant 127 of 154

010010000110010101101100011011000110111100100000011001100110010101101100011011000110111101110111001000000111001101110100011000010111001001110100011100 (Translation Protocol Activated)

Hello fellow startravellers. We are very pleased to meet you.

## Description variant 128 of 154

Greetings from the \[contact_empire.GetName\]. We are very pleased to meet your people, and look forward to a long and profitable future with you. Come \[From.GetSpeciesName\], let us enjoy some marob root tea together.

## Description variant 129 of 154

Greetings from the \[contact_empire.GetName\]. We are very pleased to meet your people, and look forward to a long and profitable future with you. Come \[From.GetSpeciesName\], let us show you what Brunali hospitality is all about.

## Description variant 130 of 154

Greetings from the \[contact_empire.GetName\]. In order to traverse our space you must comply with our imperatives, and telepathic beings are not permitted. If you comply with these, we shall have no trouble. So \[From.GetSpeciesName\], let's talk.

## Description variant 131 of 154

Greetings from the \[contact_empire.GetName\], it is a pleasure to meet you. I am \[contact_empire.GetRulerName\] and I simply must invite you to a prestigious event called Tsunkatse on the surface.

We are very pleased to meet your people, and look forward to a long and profitable future of Tsunkatse broadcasting deals with you. Come \[From.GetSpeciesName\], let us make a deal.

## Description variant 132 of 154

I could snap your puny neck with one twist. Hmph, a trophy hardly worth taking. Tell me prey, why do you contact the \[contact_empire.GetName\]? The \[From.GetSpeciesName\] people are barely worth the Hunt.

## Description variant 133 of 154

We are the \[contact_empire.GetName\], under the command of the \[contact_empire.GetRulerTitle\]. If you come to our territory we shall take your vessels by force. Come \[From.GetSpeciesName\], let us see what you have.

## Description variant 134 of 154

Greetings from the \[contact_empire.GetName\]. I am \[contact_empire.GetRulerName\], and you are \[From.GetRulerName\]. Come now \[From.GetRulerName\], let us talk. I do not know how you say it, what is a welcome mat?

## Description variant 135 of 154

Greetings from the \[contact_empire.GetName\], may Domar's light guide you safely through the darkness. Come \[From.GetSpeciesName\], let us talk about you joining Domar's light.

## Description variant 136 of 154

Omara s'alas! Hello there friends, I am \[contact_empire.GetName\] from the \[contact_empire.GetName\]. Are we glad to see you, as long as you stay away from our rubble! We are very pleased to meet your people, and look forward to a long and profitable future of trade and commerce with you.

Come \[From.GetRulerName\], let us make you a nice Talaxian spice stew served over lovely leola rice pilaf, to celebrate this day.

## Description variant 137 of 154

Do not be alarmed by our appearance. We are the \[contact_empire.GetName\], and we are pleased to meet such a vibrant and ...healthy looking nation such as the \[From.GetName\]. Many of us are afflicted by a terrible plague known as the Phage, and would be interested to share our research with the \[From.GetName\].

## Description variant 138 of 154

We are pleased to see you are well, our child, but continue to advise caution. Your fleet does not meet with the Vulcan Expeditionary Groups standards for safety, and your warp coils are unaligned properly. We have, as always, your best interests at heart.

## Description variant 139 of 154

Ah, the Vulcans' pet pink skins. Well. You are not as ugly as we were warned, but it remains to be seen if you can be trusted.

## Description variant 140 of 154

Hmmm. I'm told this fleet is the pride and joy of Earth. I find it small and unimpressive.

## Description variant 141 of 154

Do you think we have forgotten what happened at Weytahn, pointy-ear? As far as the chancellor is concerned, we have nothing to talk about.

## Description variant 142 of 154

Hmmm. I'm told that logic is the prized tenant of Vulcan. I find it stupid and unimpressive.

## Description variant 143 of 154

Greetings from Earth. I represent \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] of the \[contact_empire.GetName\]. We thank you for the assistance you have given us since First Contact all those years ago.

## Description variant 144 of 154

Prior to the Paan Mokar incident, the Science Academy has always summarised that a sub-temperate eco-system would lead to the evolution of careful, deliberate beings. The continued illogical behavior of the Andorian Guard belays that hypothesis. It would be prudent of you to recognise your technological inferiority.

## Description variant 145 of 154

Hmmm. I'm told the Imperial Guard is the pride and joy of Andoria. I find it small and unimpressive.

## Description variant 146 of 154

Greetings from Earth. I represent \[contact_empire.GetRulerTitle\] \[contact_empire.GetRulerName\] of the \[contact_empire.GetName\]. It is our honour to meet fellow space travellers.

## Description variant 147 of 154

Greetingsss from the Selay Clutchessss. We hope you refrain from any of the hunting activitiesss we hav- pleaaasse get the ambasssador out of your mouth

## Description variant 148 of 154

Excellent, more prey to hunt. You will be a worthy prey for our hunting packs, and we shall honour you by picking the flesh clean from your bones.

## Description variant 149 of 154

Hostile Automated Personnel Unit fleet detected. Engaging tactical overlay. Prime Command Unit Automated Commander 001 has been alerted to your continued existence. Please allow a short interval so the situation may be remedied.

## Description variant 150 of 154

Hostile Automated Personnel Unit fleet detected. Engaging tactical overlay. Elite Admin Substrate has been alerted to your continued existence. Please allow a short interval so the situation may be remedied.

## Description variant 151 of 154

Fellow brothers and sisters, it is a privilege to speak to you again. We wish that the past can remain the past, and our future together will remain bright.

## Description variant 152 of 154

So the ancient traitors raise their logic-filled heads from the sand once again. Your failure to embrace your emotions has left you weak. Look at all we have accomplished in the great \[contact_empire.GetName\].

## Description variant 153 of 154

You escaped from us once \[From.GetSpeciesName\], but your worthless species will never thrive without us. We made you what you are today. You owe us everything.

## Description variant 154 of 154

Great enslavers! We shall never return to you. We proved we are strong, stronger than you!

## Trigger Conditions

The event can only fire if:

- Target "contact empire" exists
- **Not:** Is the same as Target "contact empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [anomaly.4016](anomaly.4016.md)
- **Target "contact empire":**
  - Remember this as target *"contact_speaker"*
- *Log: "action.1 triggered for \[root.GetName\] with \[event_target:contact_empire.GetName\]"*

## Options (5)

1. Greetings, \[contact_speaker.GetSpeciesNamePlural\].
2. Diplomacy is irrelevant.
3. We wish for nothing but to be friends, \[contact_speaker.GetSpeciesNamePlural\].
4. We do not take kindly to your sort!
5. Keep out of our way or we will make you!

## Option 1 of 5: Greetings, \[contact_speaker.GetSpeciesNamePlural\].

Button text key: `action.1.a`

### Shows if

The option is only shown if:

- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophile** ethic
  - Has **Fanatic Xenophile** ethic
  - Has **Egalitarian** ethic
  - Has **Fanatic Egalitarian** ethic
  - Has **Authoritarian** ethic
  - Has **Fanatic Authoritarian** ethic
  - Has **Militarist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Pacifist** ethic
  - Has **Fanatic Pacifist** ethic
  - Has **Materialist** ethic
  - Has **Fanatic Materialist** ethic
  - Has **Spiritualist** ethic
  - Has **Fanatic Spiritualist** ethic
  - Has **Gestalt Consciousness** ethic
- Is not an Assimilator
- Is Infester: **no**

## Option 2 of 5: Diplomacy is irrelevant.

Button text key: `action.1.borg`

### Shows if

The option is only shown if:

- Is an Assimilator empire
- Is Infester: **no**

### Effects

- Large Fixed Unity Reward: **yes**

## Option 3 of 5: We wish for nothing but to be friends, \[contact_speaker.GetSpeciesNamePlural\].

Button text: We wish for nothing but to be friends, \[contact_speaker.GetSpeciesNamePlural\]. (key `action.1.e`)

This button text is used if:

- **Not:** Is the same species as Target "contact empire"
- Is Xenophile

### Requires

The option can only be picked if:

- *(On fail) \[object Object\],\[object Object\]*

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
custom_tooltip_fail = {
    text = friendship_already_precluded
    event_target:contact_empire = {
        NOR = {
            has_opinion_modifier = {
                who = root
                modifier = opinion_caught_hacking
            }
            has_opinion_modifier = {
                who = root
                modifier = opinion_hostile_first_contact
            }
            has_opinion_modifier = {
                who = root
                modifier = opinion_hostile_first_contact_vivisection
            }
            has_opinion_modifier = {
                who = root
                modifier = opinion_hostile_first_contact_hungry
            }
        }
    }
}
```

### Shows if

The option is only shown if:

- Is not an Assimilator
- **Any one of:**
  - Is not homicidal
  - **All of:**
    - Has valid civic: **Determined Exterminator**
    - **Target "contact empire":**
      - Has authority type **Machine Intelligence**
- **Not:** Has valid civic: **Inward Perfection**
- **Not all of these:**
  - Has **Fanatic Spiritualist** ethic
  - **Target "contact empire":**
    - Has authority type **Machine Intelligence**
- **Any one of:**
  - **Not:** Has **Fanatic Xenophobe** ethic
  - **Target "contact empire":**
    - Is the same species as The root scope

### Effects

- **Icon:**
  - Icon: GFX Option Icon Friendly
  - We shall seek friendly relations with the \[contact_empire.GetName\].
- **If the following is true:**
  - **Any one of:**
    - Is not a normal country
    - **Target "contact empire":**
      - Country type is **Unaffected Race**
- **Then do:**
  - *The \[contact_empire.GetName\] care little for our diplomatic maneuvering.*
- **Otherwise:**
  - *We shall seek friendly relations with the \[contact_empire.GetName\].*
  - **Target "contact empire":**
    - Apply opinion modifier *"opinion_friendly_first_comms_greeting"* towards The root scope

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if Is Xenophile
- **Less likely (x0.5)** if
  - Is Xenophobe OR Is a Gestalt Consciousness
- **More likely (x4)** if
  - **Any one of:**
    - **All of:**
      - Is a Machine Empire
      - **Target "contact empire":**
        - Is a Machine Empire
    - **All of:**
      - Is a Hive Mind
      - **Target "contact empire":**
        - Is a Hive Mind
- **Less likely (x0.1)** if First Contact Custom Greeting:

## Option 4 of 5: We do not take kindly to your sort!

Button text: We do not take kindly to your sort! (key `action.1.ac`)

This button text is used if:

- Is Xenophobe

### Shows if

The option is only shown if:

- Is not an Assimilator

### Effects

- **Icon:**
  - Icon: GFX Option Icon Isolationist
  - We shall seek to distance ourselves from the \[contact_empire.GetName\], giving them -33% Spy Network growth on us.
- **If the following is true:**
  - **Any one of:**
    - Is not a normal country
    - **Target "contact empire":**
      - Country type is **Unaffected Race**
- **Then do:**
  - *The \[contact_empire.GetName\] care little for our diplomatic maneuvering.*
- **Otherwise:**
  - *We shall seek to distance ourselves from the \[contact_empire.GetName\], giving them -33% Spy Network growth on us.*
  - ***Behind the scenes:***
    - **Target "contact empire":**
      - **Pick a random spy network:**
        - **Where:**
          - **Target:**
            - Is the same as The root scope
        - Apply modifier **"Watchful Counterespionage"** for 15 years

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if Is Xenophobe AND Is not Militarist
- **More likely (x2)** if Has valid civic: **Inward Perfection**

## Option 5 of 5: Keep out of our way or we will make you!

Button text: Keep out of our way or we will make you! (key `action.1.ae`)

This button text is used if:

- Is Xenophobe OR Is Militarist

### Shows if

The option is only shown if:

- Is not an Assimilator
- **None of these:**
  - Has **Fanatic Pacifist** ethic
  - Has valid civic: **Inward Perfection**

### Effects

- **Icon:**
  - Icon: GFX Option Icon Hostile
  - We shall prepare for hostilities with the \[contact_empire.GetName\], giving us +33% Spy Network growth on them.
- **If the following is true:**
  - **Any one of:**
    - Is not a normal country
    - **Target "contact empire":**
      - Country type is **Unaffected Race**
- **Then do:**
  - *The \[contact_empire.GetName\] care little for our diplomatic maneuvering.*
- **Otherwise:**
  - *We shall prepare for hostilities with the \[contact_empire.GetName\], giving us +33% Spy Network growth on them.*
  - **Target "contact empire":**
    - Apply opinion modifier *"opinion_hostile_first_comms_greeting"* towards The root scope
  - ***Behind the scenes:***
    - **Pick a random spy network:**
      - **Where:**
        - **Target:**
          - Is the same as Target "contact empire"
      - Apply modifier **"Preparations for Hostile Action"** for 15 years

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x100)** if Is homicidal
- **More likely (x2)** if Is Militarist
- **Less likely (x0.5)** if Is Pacifist
- **More likely (x2)** if First Contact Custom Greeting:
- **Less likely (x0.1)** if Is In Federation With: Event Target:Contact Empire

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - **None of the following:**
    - **Target "contact empire":**
      - **Has Relation Flag:**
        - Flag: No Coms
        - Who: Root
- **Then do:**
  - ***Behind the scenes:***
    - **If the following is true:**
      - **Target "contact empire":**
        - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
    - **Then do:**
      - Set country flag *"Story7"*
      - Set country flag *"has_encountered_other_empire"*
      - **If the following is true:**
        - **Not:** Country flag *"StoryFirst"* is set
      - **Then do:**
        - Set country flag *"StoryFirst"*

## Triggered By (15)

Events that fire this event:

- [Communications Established](action.11.md) (`action.11`) - via option 1 "Excellent.", option 2 "Worrying.", option 3 "OK"
- [`action.40`](action.40.md) - via its own effects (not a specific option)
- [Special Project Completed](anomaly.4012.md) (`anomaly.4012`) - via option 1 "Help them."
- [`fallen_empires.10`](fallen_empires.10.md) - via its own effects (not a specific option)
- [`fallen_empires_awakening.1`](fallen_empires_awakening.1.md) - via its own effects (not a specific option)
- [`fallen_empires_awakening.3`](fallen_empires_awakening.3.md) - via its own effects (not a specific option)
- [`fallen_empires_awakening.2001`](fallen_empires_awakening.2001.md) - via its own effects (not a specific option)
- [`first_contact.1050`](first_contact.1050.md) - via its own effects (not a specific option)
- [`first_contact_critters.1000`](first_contact_critters.1000.md) - via its own effects (not a specific option)
- [Communications Established](preftl.1111.md) (`preftl.1111`) - via its own effects (not a specific option)
- [Special Project Completed](STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`) - via option 1 "Help them."
- [New Contact](STH_operation.2551.md) (`STH_operation.2551`) - via option 1 "Interesting..."
- [The Protostar arrives](STH_prodigy.10.md) (`STH_prodigy.10`) - via option 1 "Battle Stations."
- [Harsh Words from Solum](STH_prodigy.123.md) (`STH_prodigy.123`) - via option 1 "We must prepare."
- [A message of Peace from Solum](STH_prodigy.125.md) (`STH_prodigy.125`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [\[DefiledCountry.GetName\]](anomaly.4016.md) (`anomaly.4016`) - from the event's own effects (not a specific option)

Parts: [1](action.1.md) | [2](action.1.part-2.md) | [3](action.1.part-3.md)

---

[Events index](index.md) | [All areas](../index.md)
