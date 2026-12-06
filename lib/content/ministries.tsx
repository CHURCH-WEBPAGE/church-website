import type { ReactNode } from 'react'
import { site } from '@/lib/site'

export type Contact = { name: string; email?: string }

export type MinistryPage = {
  slug: string
  /** Name used on cards and in the volunteer form. */
  title: string
  /** Heading on the ministry's own page. */
  pageTitle: string
  heroSubtitle?: string
  heroImage: string
  heroPosition?: 'top' | 'center' | 'bottom'
  cardImage: string
  /** Short text on the /ministries listing. */
  summary: string
  body: ReactNode
  join?: {
    skills?: string
    contacts: Contact[]
    note?: ReactNode
  }
  gallery?: { title: string; folder: string; count: number }
  /** Hidden from listings (the live site did not link to it). */
  unlisted?: boolean
}

const Mail = ({ to }: { to: string }) => <a href={`mailto:${to}`}>{to}</a>
const Tel = ({ to, children }: { to: string; children: ReactNode }) => (
  <a href={`tel:${to}`}>{children}</a>
)

/** The church's core ministries (age and gender groups). */
export const ministries: MinistryPage[] = [
  {
    slug: 'children',
    title: 'Children’s Ministry',
    pageTitle: 'Children Church',
    heroSubtitle:
      'Raising children to have a genuine encounter with the Lord Jesus.',
    heroImage: '/images/gallery/children/17.webp',
    heroPosition: 'bottom',
    cardImage: '/images/gallery/children/17.webp',
    summary:
      'We believe in teaching children to love God because they are the leaders of tomorrow, and we seek parents and guardians to partner with us.',
    body: (
      <>
        <p>
          The Children Ministry, with 8 members (1 youth, 7 adults), has a goal
          of creating a spiritual atmosphere where the core spiritual truths are
          imparted and children can experience God and develop daily interaction
          with the Most High God.
        </p>
        <h3>How we achieve our objectives</h3>
        <ul>
          <li>Bible lessons through Sunday School classes</li>
          <li>Colourful and picturesque PowerPoint presentations</li>
          <li>Training for our teachers</li>
        </ul>
      </>
    ),
    join: {
      skills:
        'Have passion for children, Patience, Communication and enthusiasm.',
      contacts: [
        { name: 'Sister Mary Kanu', email: 'childrenchurch@foursquarevgc.org' }
      ],
      note: 'Please go through the teacher training department of the Sunday School.'
    },
    gallery: { title: 'Children Pictures', folder: 'children', count: 20 }
  },
  {
    slug: 'teenagers',
    title: 'Teenagers’ Ministry',
    pageTitle: 'Teenagers Ministry',
    heroSubtitle:
      'To minister Christ to the teenagers until Christ is formed in them, and to help them reach out to their network of friends for Christ.',
    heroImage: '/images/gallery/teenagers/1.webp',
    cardImage: '/images/gallery/teenagers/1.webp',
    summary:
      'This ministry exists for the spiritual growth of teens aged 13–19, recognising that youth and young adults play a vital role in the life of the Church.',
    body: (
      <>
        <p>
          Our goal in the Teens Ministry, with 14 members (3 youths, 11 adults),
          is to minister to the Teens during Sunday Worship Service and Sunday
          School, breaking down God’s Word and the various monthly themes to the
          Teens in a way they can understand and relate to.
        </p>
        <h3>How we achieve our objectives</h3>
        <ul>
          <li>Sunday Worship Service</li>
          <li>Sunday School</li>
          <li>Teens Hangout</li>
          <li>Teens Camp</li>
          <li>Timothy Summit</li>
          <li>Group Discussions</li>
          <li>Movie Sundays</li>
        </ul>
      </>
    ),
    join: {
      skills:
        'A passion for Teens; a passion to teach and mentor young lives; ability to connect and relate with the younger generation.',
      contacts: [{ name: 'Odera Okonkwo', email: 'ohderah@gmail.com' }],
      note: 'Anyone with a passion to minister to teenagers can first meet the Head of Ministry. Due to the peculiar nature of working with young ones, be ready to go through a process of background checks and referrals.'
    },
    gallery: { title: 'Teenagers Pictures', folder: 'teenagers', count: 8 }
  },
  {
    slug: 'youth',
    title: 'Youth Church',
    pageTitle: 'Youth Church',
    heroSubtitle:
      'Empowering young hearts to shine brightly in faith, purpose, and unity.',
    heroImage: '/images/gallery/youths/9.webp',
    heroPosition: 'center',
    cardImage: '/images/gallery/youths/9.webp',
    summary:
      'Youth Ministry exists to provide each and every young person an opportunity to grow personally and spiritually, while exploring ideas, values, and faith within a supportive community of peers and adults.',
    body: (
      <>
        <p>
          Welcome to the vibrant online space of the Foursquare Gospel Church
          VGC’s Youth Church! Our Youth Ministry is dedicated to nurturing young
          individuals, guiding them on the path to becoming Christlike through
          fellowship and discipleship.
        </p>
        <p>
          Step into the dynamic virtual realm of Foursquare Gospel Church VGC’s
          Youth Church, where our vibrant Youth Ministry is on a mission to
          nurture young souls, guiding them on the transformative journey to
          becoming Christlike through fellowship and discipleship. In the
          recently concluded church year, our youth community witnessed an
          overflow of God’s favour and mercies, celebrating breakthroughs in
          spiritual growth, academics, careers, and businesses.
        </p>
        <p>
          Despite facing challenges like changes in leadership, relocations, and
          the tender remembrance of departed members, we stood united, giving
          glory to God. The year unfolded with six joyous weddings, the arrival
          of three precious babies, and the collective strength to navigate
          loss.
        </p>
        <p>
          Reflecting on our performance against key deliverables, the Youth
          Ministry actively pursued its mission through a tapestry of events.
          From the soul-stirring Worship at Sunset and the empowering Ignite
          Prayer Conference to the impactful March for Jesus and the dynamic
          Youth Week, each occasion aimed at evangelism and enhancing spiritual
          capacity.
        </p>
        <p>
          To cultivate a sense of community, we established two youth house
          fellowship centres, drawing an average of 14 enthusiastic youths every
          Sunday. The collaboration between our Young &amp; Musical team and the
          Adult Choir in events like The Passion Worship and Christmas Worship
          Concert showcased unity across generations.
        </p>
        <p>
          Emphasising inclusivity, we welcomed eight youth worshippers as
          official members of the church. Our efforts to retain visitors in
          youth events and services yielded positive results, with thirteen
          youths choosing to stay and grow with us, surpassing the previous
          year’s figures. Some embarked on new journeys, with two joining
          Wellspring Church, and one assuming a leadership role in our youth
          church.
        </p>
        <p>
          Our commitment extends beyond geographical boundaries, as we
          maintained a strong connection with our diaspora community, involving
          them in prayer meetings and fostering a sense of togetherness.
        </p>
        <p>
          While the annual youth gala night took a backseat due to the bustling
          activities, we wrapped up the year with an unforgettable end-of-year
          hangout at VGC Park.
        </p>
        <p>
          Join us in celebrating a year of growth, fellowship, and divine
          connections as we look forward to the exciting adventures that await
          in the upcoming seasons. Welcome to the Youth Church family at
          Foursquare Gospel Church VGC!
        </p>
      </>
    ),
    join: {
      contacts: [{ name: 'Okien Peters' }, { name: 'IK Esefo' }],
      note: (
        <>
          Reach out to the Youth administrative team by email on{' '}
          <Mail to='youthchurch@foursquarevgc.org' /> or call{' '}
          <Tel to='+2348071556176'>+234 807 155 6176</Tel>.
        </>
      )
    },
    gallery: { title: 'Youth Pictures', folder: 'youths', count: 12 }
  },
  {
    slug: 'women',
    title: 'Women’s Ministry',
    pageTitle: 'Women Ministry',
    heroSubtitle:
      'A gathering of inspiring women, empowering one another through shared experiences and fellowship, fostering deep relationships.',
    heroImage: '/images/gallery/women/2.webp',
    cardImage: '/images/gallery/women/23.webp',
    summary:
      'Dedicated to affirming, equipping, and mobilising women, and providing a way for women to be more connected to the body of Christ through the Tuesday weekly prayer meeting and other church activities.',
    body: (
      <>
        <p>
          Welcome to the Foursquare Women International (FWI) section of
          Foursquare Gospel Church VGC, a vibrant community of women dedicated
          to faith, fellowship, and service. At FWI, we celebrate the
          transformative power of God’s love in the lives of women. Our mission
          is to foster spiritual growth, nurture relationships, and engage in
          meaningful service within and beyond our church community.
        </p>
        <p>
          Our commitment to prayer, evangelism, and serving in our diverse roles
          has not only strengthened our individual walks with God but has also
          contributed to the growth of our community.
        </p>
        <p>
          As part of our key deliverables, ‘The Total Woman Conference’ was a
          highlight, bringing together women for a powerful time of rejuvenation
          and reflection in the presence of the Lord. Led by Elder Mrs. Yemi
          Lemo, the conference is a testament to our dedication to spiritual
          enrichment. Our Tuesday prayer altar, a consistent source of spiritual
          empowerment, witnessed increased attendance, reflecting the hunger for
          communion and growth.
        </p>
        <p>
          Beyond planned activities, we engage in impactful evangelism,
          witnessing the transformation of lives through dedicated sessions. As
          we embark on a new church year, our focus remains on trusting and
          believing in God’s leading for a deeper walk with Him.
        </p>
        <p>
          Join us at FWI, where women of faith come together to inspire, uplift,
          and empower one another in our collective journey of discipleship.
          Come be a part of our community as we seek to make a difference for
          Christ in our families, church, and the world.
        </p>
      </>
    ),
    join: {
      contacts: [
        { name: 'Mrs. Kikelomo Lawal', email: 'fwi@foursquarevgc.org' }
      ]
    },
    gallery: { title: 'Women Pictures', folder: 'women', count: 24 }
  },
  {
    slug: 'men',
    title: 'Men’s Ministry',
    pageTitle: 'Men Ministry',
    heroSubtitle:
      'The Council of Foursquare Men (CFM) exists as a body of men of 18 years and above. Any man fulfilling them is tagged a “Real Man”.',
    heroImage: '/images/backgrounds/men-hero.webp',
    cardImage: '/images/departments/men.jpg',
    summary:
      'The Council of Foursquare Men (CFM) brings together men of 18 years and above to support the church, with a mission of “preparing and equipping every man for a fruitful and effective personal ministry in the home, church, community and at work.”',
    body: (
      <>
        <p>
          Welcome to “The Council of Foursquare Men (CFM),” an integral part of
          our spiritual family.
        </p>
        <p>
          The Council of Foursquare Men is a dynamic assembly within our church,
          committed to embodying the principles of Christian manhood and
          service. Rooted in the Foursquare Gospel Church VGC’s mission, CFM
          stands as a pillar of strength, fostering a community of men dedicated
          to spiritual growth, leadership, and service to both the church and
          the broader society.
        </p>
        <p>
          In the recent church year, CFM played a pivotal role in various
          initiatives, embodying the spirit of service and brotherhood. Through
          collaborative efforts, they engaged in impactful community projects,
          exemplifying the love of Christ through practical deeds. These
          dedicated men also actively participated in church events, providing
          leadership and support where needed.
        </p>
        <p>
          As part of the broader church family, CFM aligns with the vision of
          the Foursquare Gospel Church VGC, seeking to uplift and inspire men to
          walk in the path of righteousness. Join us in celebrating the
          achievements, growth, and collective spirit of The Council of
          Foursquare Men, as we continue to stand together in faith and service,
          building a stronger community and making a lasting impact for the
          glory of God. Welcome to the CFM brotherhood at Foursquare Gospel
          Church VGC!
        </p>
      </>
    ),
    join: {
      contacts: [],
      note: (
        <>
          Reach out to the administrative team by email on{' '}
          <Mail to='cfm@foursquarevgc.org' /> or call{' '}
          <Tel to='+2348071556176'>+234 807 155 6176</Tel>.
        </>
      )
    },
    gallery: { title: 'Men Pictures', folder: 'men', count: 4 }
  },
  {
    // Ported as-is from the live site, which did not link to this page. Its copy
    // is a duplicate of the women's ministry text and needs real content.
    slug: 'family',
    title: 'Family Life',
    pageTitle: 'Family Life',
    heroSubtitle:
      'A gathering of inspiring women, empowering one another through shared experiences and fellowship, fostering deep relationships.',
    heroImage: '/images/backgrounds/ministries-hero.jpg',
    cardImage: '/images/backgrounds/family-1.webp',
    summary: '',
    unlisted: true,
    body: (
      <>
        <h3>
          Discover a sisterhood of faith and empowerment in our Ladies Ministry
        </h3>
        <p>
          We are a community of women who come together to support, encourage
          and empower each other through faith and fellowship. Our Bible
          studies, workshops and events are tailored to meet the needs of
          today’s women. We believe that every woman has the potential to be a
          leader in her own right, and we strive to empower each other through
          our shared faith in God.
        </p>
        <p>
          Join us and discover a sisterhood of faith and empowerment as we grow
          together in our relationship with God and serve others. We look
          forward to meeting you and growing together in faith and friendship.
        </p>
      </>
    ),
    gallery: { title: 'Family Pictures', folder: 'men', count: 4 }
  }
]

/** Departments that have their own page. */
export const departments: MinistryPage[] = [
  {
    slug: 'mission-and-evangelism',
    title: 'Mission and Evangelism (M&E)',
    pageTitle: 'Mission and Evangelism Ministry',
    heroImage: '/images/backgrounds/mande-hero.jpeg',
    heroPosition: 'center',
    cardImage: '/images/departments/evangelism.jpg',
    summary:
      'This department exists to equip the local church for effective mission and evangelism, and to support pastors, evangelists and missionaries.',
    body: (
      <>
        <p>
          The Missions and Evangelism Ministry of Foursquare VGC carries the
          significant responsibility of leading the entire Church in fulfilling
          the Great Commission: “Go ye into the world and preach the gospel...”
          This is a call we do not take lightly. Our understanding of our role
          as a Ministry is not to act alone, but rather to mobilise and unite
          the entire church in spreading the gospel to everyone through various
          programmes and initiatives.
        </p>
        <p>
          We firmly believe that this responsibility does not fall solely on a
          select few but on every member of the Kingdom who worships in our
          local assembly. While we do have dedicated members in our Ministry
          responsible for planning and executing activities to fulfil the Great
          Commission, we acknowledge that the call to go and make disciples is a
          collective responsibility for all of us.
        </p>
        <h3>Church Planting and Pioneering</h3>
        <p>
          We completed the payment for the additional land bought for our
          Foursquare Gospel Church, Adiva Plainfields. That Church is now fully
          connected to the Estate’s utilities. The impact of the pandemic was
          hard on them but the Lord is helping them and we trust Him for a full
          recovery and even advancement on all spiritual and ministry fronts in
          the new Church year by God’s grace.
        </p>
        <h3>e-Vangelism</h3>
        <p>
          Our Missions and Evangelism Ministry defied the lockdown and isolation
          as they creatively launched their e-Vangelism. They have leveraged
          this and various platforms to continue their evangelistic activities
          online. We thank God for the impact this is making and pray the Lord
          will continue to encourage more of our members to participate and
          grant us more access. We are confident that by God’s grace we shall
          resume our usual physical Evangelism every first and second Saturday
          of the month sometime soon.
        </p>
        <h3>Missions</h3>
        <p>
          We continue to support and partner with some Missionaries serving in
          different fields and under missions agencies. We also support some
          evangelistic ministries and projects.
        </p>
      </>
    ),
    join: {
      skills:
        'Have Passion for Missions, Communication, Listening, Patience and Enthusiasm.',
      contacts: [
        { name: 'Olorunsogo Kolawole', email: 'missions@foursquarevgc.org' }
      ]
    }
  },
  {
    slug: 'prayer',
    title: 'Prayer Ministry',
    pageTitle: 'Prayer Ministry',
    heroImage: '/images/backgrounds/prayer-hero.jpg',
    heroPosition: 'center',
    cardImage: '/images/departments/prayer.jpg',
    summary:
      'This Ministry exists to save, equip and send Prayer Warriors to present the praises and petitions of the church and community before the Lord. Every member is encouraged to join.',
    body: (
      <>
        <p>
          The Prayer Ministry serves as a vital core ministry within the church,
          dedicated to conscientious intercession for the overall wellbeing of
          the Body of Christ. Its responsibilities extend to fervent prayer for
          the evangelistic and missionary efforts of the local church, as well
          as providing prayer support for churches in the District.
        </p>
        <p>
          As of the current performance against key deliverables, the Prayer
          Capacity Building Section aims to launch a new curriculum, enrol
          additional participants, engage more instructors, and enhance the
          utilisation of the virtual prayer library. The Prayer Section focuses
          on improving the publicity of the Virtual Prayer Room (VPR) every
          Sunday, organising special prayers related to the VPR, and initiating
          special prayer programmes as needed.
        </p>
        <p>
          In fulfilling these targets, the VPR has been actively publicised
          during Sunday services, mid-week programmes, and through the church’s
          WhatsApp bot. Despite facing various challenges, the Virtual Prayer
          Room has been sustained, and its one-year anniversary was celebrated
          with testimonies from participants. The Project 30/30 Prayer
          initiative, launched in October 2022, aims to pray for Nigeria for 30
          minutes every day over three periods of 30 days, totalling 90 days of
          dedicated prayer for the fulfilment of the prophecy of Pa Sydney Elton
          over Nigeria.
        </p>
        <p>
          The focus of the Prayer Support Services is to increase participation
          in various prayer platforms, mobilise team members responsible for
          each platform to engage those who have not participated over time, and
          track testimonies from these platforms. Additionally, a bi-weekly
          prayer meeting is held to pray for all prayer platforms and upcoming
          events in the Church.
        </p>
        <p>
          The Church Prayer Programmes Section’s sole target for the current
          period is to ensure the smooth implementation of prayer programmes and
          events organised by the Church. To achieve this, prayers are offered
          every Saturday in preparation for the Church service on Sunday and
          other prayer programmes.
        </p>
        <p>
          <a
            href={site.prayerSchoolRecordings}
            target='_blank'
            rel='noreferrer'
            className='btn-primary not-prose'
          >
            View Prayer School Recordings
          </a>
        </p>
      </>
    ),
    join: {
      skills:
        'Have Passion for Intercessory Prayers, Scriptural Understanding, Patience, Communication and Enthusiasm.',
      contacts: [
        { name: 'Mrs Lolade Ososami', email: 'prayerrequest@foursquarevgc.org' }
      ]
    }
  },
  {
    slug: 'hall-of-mentorship',
    title: 'Hall of Mentorship Programme',
    pageTitle: 'Hall of Mentorship Ministry',
    heroImage: '/images/departments/mentorship.jpeg',
    heroPosition: 'bottom',
    cardImage: '/images/departments/mentorship.jpeg',
    summary:
      'We initiate and guide mentor-mentee relationships with the goal of ensuring all-round progress and total wellbeing of mentees on our programme.',
    body: (
      <>
        <p>
          The objective of the Hall of Mentorship (HOM) is the total development
          (spiritual, ethical / moral, and personal) of the teens and youth
          within the guidelines articulated in the “Hall Book”. The participants
          admitted to the ‘Hall of Mentorship’ are members or attendees of the
          Foursquare Gospel Church, VGC.
        </p>
        <p>
          The Hall Tenders are a team comprised of members of the church, as
          appointed by the Church Council, responsible for coordinating the HOM.
          The Mentees are individuals who are willing to learn and develop their
          own skills / competencies for personal growth and to meet the
          challenges of the Christian life.
        </p>
        <h3>Performance against key deliverables</h3>
        <p>
          Our 2022/2023 key focus was to deliver on the 2022/2023 hall of
          mentorship annual intake cycle and improve on the follow-up system to
          enhance the value delivered by the HOM. Specifically, we planned to:
        </p>
        <ol>
          <li>
            Review the performance of the previous year’s intake. This was done
            successfully.
          </li>
          <li>
            Execute the mentor-mentee intake programme for the 2022/2023 cycle.
            We were unable to do so.
          </li>
          <li>
            Hold a career and professional development session for teens and
            youths in collaboration with the Teens and Youth churches; however,
            a decision was taken to merge ours with the CFM’s capacity building
            programme for teens and youth.
          </li>
          <li>
            Onboard new Hall Tenders. We achieved this. The mentor-mentee intake
            programme was postponed due to a decision to improve its structure
            and format to better reflect the needs of the church as well as
            improve its efficiency.
            <p>
              Under the new dispensation, the execution of the programme will be
              devolved to the relevant arms of the church, namely the men’s
              community (CFM), teens community (Teens Ministry) and youth
              community (Youth Ministry). Hall tenders are already in
              conversation with the communities to work out how to achieve the
              objective in which they will be actively involved in the
              operations.
            </p>
          </li>
        </ol>
      </>
    ),
    join: {
      skills:
        'Mentoring, Relational Skills, Patience, Communication and Enthusiasm.',
      contacts: [
        {
          name: 'Brother Emeka Okonkwo',
          email: 'hallofmentorship@foursquarevgc.org'
        }
      ]
    }
  },
  {
    slug: 'multimedia',
    title: 'Multimedia',
    pageTitle: 'Multimedia Ministry',
    heroImage: '/images/backgrounds/multimedia-hero.jpg',
    heroPosition: 'bottom',
    cardImage: '/images/departments/multimedia.jpg',
    summary:
      'This ministry provides technical support required during worship services, and records various events and sermons.',
    body: (
      <>
        <p>
          At the Multimedia Ministry of Foursquare Gospel Church VGC, we believe
          in the power of technology to enhance and amplify the message of the
          gospel. Our ministry is dedicated to leveraging multimedia tools to
          create meaningful and immersive worship experiences that connect
          hearts to the transformative love of Christ.
        </p>
        <p>
          Through a dynamic blend of audio, video, graphics, and technology, we
          strive to make every worship service, event, and communication a
          powerful encounter with the presence of God. Whether you join us in
          person or virtually, our Multimedia Ministry is committed to providing
          seamless and engaging content that reaches hearts and minds with the
          timeless message of hope and salvation.
        </p>
        <p>
          At Foursquare Gospel Church VGC, the Multimedia Ministry is more than
          technology. It’s a conduit for worship, connection, and the
          proclamation of God’s Word in a visually and audibly impactful way.
          Welcome to a space where technology meets spirituality, and together,
          we strive to make a lasting impact for the Kingdom.
        </p>
      </>
    ),
    join: {
      skills:
        'Digital skills, Attention to detail, Recording & Editing, Technical skills, Patience, Communication and Enthusiasm.',
      contacts: [{ name: 'Pst Alex Adebayo', email: 'media@foursquarevgc.org' }]
    }
  },
  {
    slug: 'tim-corps',
    title: 'TimCorps Programme',
    pageTitle: 'TimCorps Ministry',
    heroImage: '/images/departments/timcorps.jpg',
    heroPosition: 'bottom',
    cardImage: '/images/departments/timcorps.jpg',
    summary:
      'We are focused on transforming the lives of 1000 young people (aged 13–25) living in communities around the church.',
    body: (
      <>
        <p>
          The TimCorps Programme is focused on transforming the lives of young
          people (aged 13–25 years) living in the underserved communities around
          our local church. During the period under review, in addition to the
          Discipleship Programme, TimCorps progressed its mission in support of
          the educational development of its members with targeted intervention
          of the TimCorps Education Support Fund (TESF).
        </p>
        <p>
          Through scholarships, tutorial classes, textbooks, external exam fees
          (WAEC/NECO/JAMB) and related support, TESF provided for the
          educational needs of an expanding group of members at numerous
          academic institutions. We are ever thankful for the positive impact
          being made in the lives of these beneficiaries because of these
          interventions.
        </p>
        <h3>Outreach</h3>
        <p>
          The Christmas Programme held on December 29, 2022, was repurposed as a
          combined outreach / in-reach targeting both old members and new
          converts. The event was combined with the Graduation Ceremony of the
          second Cohort of eighteen (18) Junior Disciplers (JD) bringing us to a
          total of thirty-five (35) JDs. To God’s glory, we recorded a total of
          eighty-three (83) guests as opposed to the two hundred and fifty that
          we had targeted for the 2022/2023 December outreach. To God’s glory,
          seventeen (17) Decisions for Christ were recorded during the event.
        </p>
        <h3>Spiritual / Discipleship</h3>
        <p>
          The Discipleship Programme continued throughout the year catering to a
          total of three hundred and forty-three (343) members with an average
          weekly attendance of forty (40) members every Sunday. We continued to
          focus attention on our goal of increasing mature disciples to two
          hundred (200) teens. We planned to increase the number of our Junior
          Disciplers to fifty within the reporting period but were able to get
          up to thirty-five.
        </p>
        <h3>Educational support</h3>
        <p>
          The TimCorps Education Support Fund (TESF), inaugurated in May 2021,
          has made commendable impact in the lives of TimCorps members. The
          educational support is provided under a well-structured arrangement
          for effective management and is targeted to improve attendance and
          spiritual development of committed TimCorps members who have graduated
          into the Junior Disciples class and serve as role models and assistant
          coordinators to drive future TimCorps expansion.
        </p>
      </>
    ),
    join: {
      skills: 'Empathy, Leadership, Patience, Communication and Enthusiasm.',
      contacts: [
        { name: 'Dcn. Olumide Bajomo', email: 'timcorps@foursquarevgc.org' }
      ]
    }
  },
  {
    slug: 'the-comfort-centre',
    title: 'The Comfort Centre',
    pageTitle: 'The Comfort Centre Ministry',
    heroImage: '/images/departments/comfort-centre.jpg',
    heroPosition: 'center',
    cardImage: '/images/departments/comfort-centre.jpg',
    summary:
      'We lend a listening ear and equip individuals with tools to manage emotional and psychological stress and trauma.',
    body: (
      <>
        <p>
          The Comfort Centre Ministry at Foursquare Gospel Church VGC is a place
          of solace, compassion, and support. In the heart of our church
          community, the Comfort Centre Ministry is dedicated to providing
          comfort, encouragement, and a listening ear to those facing life’s
          challenges and uncertainties.
        </p>
        <p>
          The Comfort Centre is a Christian-based, counselee-focused, and
          result-oriented private counselling service facility set up and
          operated by the Foursquare Gospel Church, VGC. It provides free
          broad-based counselling services and is manned by professional, highly
          experienced volunteer counsellors.
        </p>
        <p>
          Our vision is “To help transform personal challenges into
          life-enhancing opportunities.” The scope of our counselling services
          covers areas such as marriage and family, guidance and career,
          rehabilitation, mental health, educational, relational, and online
          counselling services.
        </p>
        <p>
          In times of sorrow, loss, or distress, our ministry stands as a pillar
          of strength, offering a safe haven for individuals and families
          seeking solace and understanding. Through prayer, counselling, and a
          network of caring individuals, the Comfort Centre Ministry extends a
          helping hand to those navigating difficult seasons, reminding them
          that they are not alone.
        </p>
        <p>
          From grief counselling to community outreach, we are committed to
          fostering an environment where everyone can find the comfort they need
          in the embrace of God’s love.
        </p>
        <p>
          Join us at Foursquare Gospel Church VGC’s Comfort Centre Ministry,
          where compassion meets community, and together, we journey through
          life’s challenges with the assurance that God’s comfort is
          ever-present. Welcome to a place where you can find hope, healing, and
          the strength to face each day with grace.
        </p>
      </>
    ),
    join: {
      skills:
        'Have Passion for People, Empathy, Patience, Active Listening, Communication and Counselling Skills.',
      contacts: [
        { name: 'Mrs Chidi Ichaba', email: 'comfortcentre@foursquarevgc.org' }
      ]
    }
  }
]

/** Departments without a page of their own, listed on /ministries. */
export const otherDepartments = [
  {
    title: 'Ushering Ministry',
    summary:
      'Welcomes, encourages, and supports people before, during and after each church service.',
    image: '/images/departments/ushering.jpg'
  },
  {
    title: 'Administrative and Logistics',
    summary:
      'Exists to encourage, track, and report attendance to the Church Office, and to the Membership Caring and Retention Group.',
    image: '/images/departments/admin.jpeg'
  },
  {
    title: 'Follow Up Ministry',
    summary:
      'Follow-up ministry exists to provide the church with a workable process for follow-ups after the first visit to the church, and to assimilate and incorporate those who make a decision for Christ (Salvation) into the life and ministry of the church.',
    image: '/images/departments/follow-up.jpeg'
  },
  {
    title: 'Welfare and Hospitality',
    summary:
      'Exists to provide for the less privileged in the church and community.',
    image: '/images/departments/welfare.jpeg'
  },
  {
    title: 'Home and Life Ministry (HLM)',
    summary:
      'House fellowships are small groups that meet at various homes of members.',
    image: '/images/departments/home-and-life.jpeg'
  },
  {
    title: 'Couples Fellowship and Specialized Counselling',
    summary:
      'To help couples grow in their marriage, teach them God’s design for marriage, and equip them with practical skills for building their marriage on purpose.',
    image: '/images/departments/counselling.jpeg'
  },
  {
    title: 'Event Management',
    summary:
      'The administrative department of the church that handles events and makes planning easy, for example the Easter programme and Christmas carols.',
    image: '/images/departments/events.webp'
  },
  {
    title: 'Building and Construction',
    summary:
      'Exists for building matters and any addition to the church sanctuary.',
    image: '/images/departments/building.jpeg'
  },
  {
    title: 'Music Ministry',
    summary:
      'This ministry exists to facilitate worship, fellowship, encouragement and outreach through a balanced programme of music. It also inspires, encourages, trains, and directs those whom God has called into the music ministry with a spirit of service.',
    image: '/images/departments/music.jpg'
  },
  {
    title: 'Security Ministry',
    summary:
      'Security exists to provide a safe and secure environment for members and visitors in many ways.',
    image: '/images/departments/building.jpeg'
  },
  {
    title: 'Christian Education',
    summary:
      'Christian Education Ministry exists to provide, develop and promote programmes that equip individuals for discipleship. There are three areas of focus, namely: spirituality, service and education.',
    image: '/images/departments/education.jpeg'
  }
]

export const allMinistryPages = [...ministries, ...departments]

export const getMinistryPage = (slug: string) =>
  allMinistryPages.find(page => page.slug === slug)

/** Every group a volunteer can choose in the "Join a ministry" form. */
export const volunteerOptions = [
  ...ministries.filter(m => !m.unlisted).map(m => m.title),
  ...departments.map(d => d.title),
  ...otherDepartments.map(d => d.title)
]
