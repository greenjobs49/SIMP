import { upload } from '../../lib/wp.js';
import './training.css';
import './page.css';
import { Children, useState } from 'react';

const paths = {
  laptop: 'M4 5h16v11H4zM2 19h20',
  student: 'M2 8l10-4 10 4-10 4zM6 10v4c3 3 9 3 12 0v-4',
  rupee: 'M6 4h12M6 9h12M6 4c10 0 10 10 0 10l9 7',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4',
  clock: 'M12 3a9 9 0 100 18 9 9 0 100-18M12 7v5l4 2',
  devices: 'M4 16V5h14v3M2 19h11M16 11h6v9h-6z',
  cloud: 'M7 11a4 4 0 010-7 5 5 0 019 0 4 4 0 011 7zM12 11v7M8 11v4H5M16 11v4h3M12 18v3M4 15v.1M20 15v.1',
  panel: 'M5 4h14l2 11H3zM4 9h16M9 4l-1 11M15 4l1 11M12 15v5M8 20h8'
};
const Icon = ({ name }) => (
  <svg className="mw-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
);

function WeekTabs({ children }) {
  const weeks = Children.toArray(children).filter((c) => c.type === 'details');
  const [active, setActive] = useState(0);
  const [, ...body] = Children.toArray(weeks[active].props.children);
  return (
    <div className="mw-tabs">
      <div className="mw-tab-list" role="tablist">
        {weeks.map((week, i) => (
          <button key={i} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}>{Children.toArray(week.props.children)[0].props.children}</button>
        ))}
      </div>
      <div className="mw-tab-panel" role="tabpanel">{body}</div>
    </div>
  );
}

function VideoCover() {
  const [playing, setPlaying] = useState(false);
  if (playing) return <iframe className="video" src="https://www.youtube-nocookie.com/embed/lG4j1L__TIs?rel=0&autoplay=1" title="Training video" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />;
  return <button type="button" className="video mw-cover" aria-label="Play video" onClick={() => setPlaying(true)} style={{ backgroundImage: 'url("' + upload('2026/11/MW-training.png') + '")' }}><span>▶</span></button>;
}


export default function MwSolarTraining() {
  return (
    <div className="training page">
      <section className="stack mw-hero" style={{ backgroundImage: 'url("' + upload("2025/03/owHwWS3i9kWLlXYD1xRdLzP8Ms.png") + '")' }}>
        <h1 className="mw-hero-title">{"MW Solar Training"}</h1>
        <div className="mw-hero-copy" style={{ color: "rgb(19, 19, 19)" }}>{" "}<p>{"Build your solar skill with our KW to MW solar training. Learn system design, financial modeling, and project management from industry experts."}</p>{" "}</div>
        <div className="split mw-hero-features" style={{"--n": 2}}>
          <div className="box"><Icon name="laptop" /><h3>{"Interactive Sessions"}</h3><p>{""}</p></div>
          <div className="box"><Icon name="student" /><h3>{"Limited Seats"}</h3><p>{""}</p></div>
        </div>
        <img className="mw-hero-image" src={upload("2025/04/mw-solar-plant-training.png")} alt="Solar panels installed in a utility-scale solar plant" loading="lazy" />
        <div className="split mw-hero-stats" style={{"--n": 4}}>
          <div className="box"><Icon name="rupee" /><h3>{"Training Free"}</h3><p>{"₹45000 + 18% GST"}</p></div>
          <div className="box"><Icon name="calendar" /><h3>{"Date"}</h3><p>{"16th December, 2026"}</p></div>
          <div className="box"><Icon name="clock" /><h3>{"Training Duration"}</h3><p>{"7 Weeks"}</p></div>
          <div className="box"><Icon name="devices" /><h3>{"Recorded Sessions"}</h3><p>{"1 Year Free"}</p></div>
        </div>
        <a className="cta mw-hero-cta" href={"https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8"} target="_blank" rel="noreferrer" style={{"background": "rgb(255, 255, 255)", "color": "rgb(0, 90, 148)"}}>{"BOOK Your SEAt Today"}</a>
      </section>
      <div className="mw-marquee" role="region" aria-label="Winter offer announcement">
        <div className="mw-marquee-track">
          <span>Winter Offer get 11% OFF! 💰 Pay just ₹40,000 + GST instead of ₹53,100 — Limited seats. Don’t miss this opportunity to level up!</span>
          <span aria-hidden="true">Winter Offer get 11% OFF! 💰 Pay just ₹40,000 + GST instead of ₹53,100 — Limited seats. Don’t miss this opportunity to level up!</span>
        </div>
      </div>
      <h2 className="mw-section-title">{"ABOUT THE KW TO MW SOLAR TRAINING"}</h2>
      <div className="split mw-about" style={{"--n": 2}}>
        <div className="stack mw-about-primary" style={{"backgroundColor": "rgb(255, 231, 227)"}}>
          <div className="box"><Icon name="cloud" /><p>{"This intensive 7-week course is designed to provide comprehensive knowledge and practical skills in solar power systems. Whether you’re a beginner or an industry professional, our course will equip you with the essential tools and insights needed to excel in the solar energy sector."}</p></div>
          <div className="split" style={{"--n": 2}}>
            <div style={{ color: "rgb(25, 25, 25)" }}>{" "}<p>{"Helps you learn site selection and assessment for optimal solar installations."}</p>{" "}</div>
            <div style={{ color: "rgb(25, 25, 25)" }}>{" "}<p>{"Equips you with the skills to master inverter selection and string sizing."}</p>{" "}</div>
          </div>
        </div>
        <div className="stack">
          <h2 style={{ color: "rgb(0, 0, 0)" }}>{"Learn From Industry Experts & Govt. Advisors"}</h2>
          <div className="box"><Icon name="panel" /><p>{"Ensures you understand the importance of proper system sizing and designing."}</p></div>
          <div className="split" style={{"--n": 2}}>
            <div style={{ color: "rgb(25, 25, 25)" }}>{" "}<p>{"Provides expertise in regulatory formalities and drafting PPAs."}</p>{" "}</div>
            <div className="stack" style={{"backgroundColor": "rgb(255, 231, 227)"}}>
              <div style={{ color: "rgb(25, 25, 25)" }}>{" "}<p>{"Introduces advanced topics like SCADA and energy management."}</p>{" "}</div>
            </div>
          </div>
          <a className="cta" href={"https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8"} target="_blank" rel="noreferrer" style={{"background": "rgb(212, 110, 95)", "color": "rgb(255, 255, 255)"}}>{"BOOK Your SEAt Today"}</a>
        </div>
      </div>
      <div className="stack mw-curriculum">
        <h2 style={{ color: "rgb(0, 0, 0)" }}>{"Course Curriculum"}</h2>
        <WeekTabs>
          <details><summary>{"First Week"}</summary><p><strong>{"Questions regarding PPA (For Investor)"}</strong></p><ul><li>{"How is the PPA Unit Rate defined?"}</li><li>{"Percent of GST applicable on the invoices that an investor raises per month against the units sold?"}</li><li>{"How many percent returns does the investor consider per annum?"}</li><li>{"On what basis are the returns considered?"}<br />{"i.e. On the Basic Cost i.e. Excl. GST Or including Insurance Amount Or Including maintenance Cost Or Including everything?"}</li><li>{"How much amount does the investor consider to get at the end of the PPA tenure."}<br />{"i.e 2 times more than what is invested or what"}</li><li>{"Bank Guarantee decided on what basis?"}</li><li>{"Security Deposit?"}</li><li>{"What is the insurance amount of the project cost? (In terms of %)"}</li><li>{"Maintenance Amount per kW per Year of the Project?"}</li><li>{"Who gets to avail the Depreciation?"}</li><li>{"How is Buy Out calculated? Clarification needed"}</li><li>{"How is Lock in Period decided?"}</li><li>{"How is a SPV prepared? Clarification needed"}</li><li>{"How much % of the share must be developers’ name?"}</li><li>{"What is Captive"}</li><li>{"What is Group Captive"}</li><li>{"Who gets carbon credits?"}</li><li>{"Whom can we sale those credits?"}</li></ul><p><strong>{"Group Net-metering | Policy is yet to be implemented"}</strong></p><ul><li>{"If there is requirement of 100kW at the location 2 but the sanctioned load is 50kW & can I install a 100kW System at the location 1 where I want to install Solar? Or do I have do load extension at location 2?"}</li><li>{"Is there any 15 min time block concern while installing Solar through Group net-metering?"}</li><li>{"If the Location 1, where I want to install solar in not under ambit of TOD i.e. it is below 20kW and the location 2, where I want to use the power, there is a need to 5kW, will the meter of location 1 meter be considered in TOD? Will I have to do load extension?"}</li><li>{"If there is requirement of 50kW at the location 2 and transformer in that location have exceeded the capacity of Solar, can I install Solar at location 1?"}</li><li>{"If there is requirement of just 2kW at the existing location but I have requirement of 300kW at my 5 different locations, can I install a Solar System then? (Sandeep)"}</li><li>{"How much charges I need to pay per unit, if I install a Solar System off site? Is there any difference in this Group Net-metering & Open Access"}</li><li>{"Can I install solar system at 2 different locations for 4 different Meters of same name (Pravara)"}</li><li>{"How is Group Net-metering different than Open Access?"}</li><li>{"What should be same, Consumer Name or Company Name or same Director?"}</li><li>{"Is there any extra process that I have to do, for group net-metering?"}</li><li>{"If Location 2 is a residence & I want to install a Solar System at location 1, can one claim benefit of Subsidy?"}</li><li>{"Can one get loan if he wants to install Solar System at Location 1 and get its benefit at location 2?"}</li></ul></details>
          <details><summary>{"Second Week"}</summary><p><strong>{"Electricity Bill Before installing Solar"}</strong></p><ul><li>{"What are the things we need to look in electricity bill before installing solar?"}<br />{"Contract Demand"}<br />{"Sanctioned Load"}<br />{"Usage of units in 3 zone excluding peak hour zone"}</li><li>{"How to calculate system required from Electricity Bill"}</li><li>{"Contract Demand Criteria?"}<br />{"1. What if the Contract Demand of the electricity bill is lesser than Solar Capacity we want to install?"}<br />{"2. What about the Demand Charges, do we need to pay as per the Solar Plant or as per the load?"}</li><li>{"Sanctioned Load Criteria?"}<br />{"1. What if the Sanctioned Load of the electricity bill is lesser than Solar Capacity we want to install?"}<br />{"2. Do we need to increase the SL according to the Solar Plant?"}</li><li>{"15 min slot criteria?"}</li><li>{"Above what capacity we can install an Open Access Plant?"}</li><li>{"What are the taxes customers’ needs to pay per unit?"}<br />{"How much are the wheeling charges, cross subsidy sub-charges, etc?"}</li><li>{"What if the units generated are not utilized in that month itself?"}</li><li>{"What about peak hour usage?"}</li><li>{"What happens if there is load shedding in the factory and units generated are not utilized?"}</li><li>{"Can you please share electricity bills of 3-4 customers who have installed Open Access Project below 1MW and above 1MW?"}</li><li>{"Can we bank the units? What are the charges"}</li><li>{"Customer gets benefit after installing an Ethanol Plant, is there any benefit for solar as well?"}</li><li>{"If a customer has already installed a solar system at his premises under netmetering, can he avail benefits of Open Access?"}</li><li>{"Same question for Behind the Meter?"}</li><li>{"Involvement of Prakashgad?"}</li><li>{"How much time is required for the whole process"}</li><li>{"Can an Open Access customer opt for only Net-metering in future (If his demand reduces)"}<br />{"In his own premises he can"}</li><li>{"Is there any zone wise criteria?Like net-metering"}</li><li>{"Are the units carried forward after a month or after Financial Year End?"}<br />{"Banking Charges are levied of 8%."}</li><li>{"Is there any exemption agriculture or residential plants?"}</li><li>{"Can MSEDCL give permission for a consumer who has only been using their power since 2-3 months and not whole year"}</li><li>{"Is there any different criteria for seasonal industries"}</li><li>{"Who cannot go for Open Access"}</li><li>{"If a customer is availing benefit of ED Exemption will that exemption still be considered after installing Open Access"}</li><li>{"Can we install Solar System below 1MW?"}</li><li>{"What are the parameters that get affected if the Solar Plant is below 1MW & above 1MW"}<br />{"15 min slot criteria after launching GOA"}</li><li>{"Sugar Factories can install Solar through SCADA System | Ultra tech has recently installed it"}</li></ul><p><strong>{"Land"}</strong></p><ul><li>{"What is the basic factor to be looked while purchasing land for Solar"}</li><li>{"How much area is required per MW"}</li><li>{"If the Land is to be rented, how much rent should we pay the land owner?"}</li><li>{"How much % rent can be increased per year?"}</li><li>{"If the process is done by us, do we deduct that amount from the rent?"}</li><li>{"Cost of leveling the land"}</li><li>{"What if the land is uneven?"}</li><li>{"Do we increase the rent per year?"}</li><li>{"What if the customer do not pay the rent?"}</li><li>{"Please provide a rental agreement between the land owner and the developer or the land owner and purchaser"}</li><li>{"Do we need to make soil test? Where do we get these tests done from?"}</li><li>{"If one party is interested to rent out his land for Solar, what kind of document we need to make between us and the owner? Any MoU or LOI type?"}</li><li>{"What if there different 7/12 of the landowner?"}<br />{"Forest Department permission?"}</li><li>{"Rural Substation is not beneficial for Open Access."}</li><li>{"Most beneficial sub-station is 132/22KVA"}</li></ul><p><strong>{"ROW"}</strong></p><ul><li>{"How much amount do we need to pay the land owner where poles are going to erected?"}</li><li>{"How much land is acquired under one pole?"}</li><li>{"Is it one time settlement cost or recurring cost?"}</li><li>{"How much amount do we need to pay to MSEB for this process?"}</li><li>{"Can you please provide an agreement copy of ROW between the farmers?"}</li></ul></details>
          <details><summary>{"Third Week"}</summary><p><strong>{"Transmission Lines"}</strong></p><ul><li>{"What is the distance between two poles?-"}</li><li>{"Is there any difference in 11kV, 22kV, 33kV, 66kV transmission lines & Pole Structure?"}</li><li>{"What is the per km cost for it? 11kV, 22kV, 33kV, 66kV"}</li><li>{"What is the height of the poles? 11kV, 22kV, 33kV, 66kV"}</li><li>{"What is the diameter of the transmission lines? 11kV, 22kV, 33kV, 66kV"}</li><li>{"Do we need to change the transmission lines if the capacity of the Solar Plant increases?"}</li><li>{"Which types of poles are preferred? Cement or metal?"}</li><li>{"What if we take the transmission lines by Road side?"}</li><li>{"Is there any other permission to be taken to install transmission lines?"}<br />{"If the transmission line of any other customer already there, can we directly connect it to those lines?"}</li><li>{"On the same pole can we extend our transmission lines too?"}</li><li>{"Can we feed the power generated from Solar directly on the MSEDCL poles?"}</li><li>{"If yes, what if there are consumers who want to use the power? How will we calculate that?"}</li><li>{"How much % of loss is incurred on these lines in terms of % per km?"}<br />{"Already calculated in the PPA & the application"}</li><li>{"Can we use AB Cable? What is the cost AB Cable"}</li></ul><p><strong>{"Bay"}</strong></p><ul><li>{"How much area is covered in Bay?"}</li><li>{"What are the major components used in a bay?"}</li><li>{"Please provide SLD of a bay"}</li><li>{"Does MSEDCL give that area on their behalf? Or do we have to purchase it?"}</li><li>{"What is the cost required for it? Capacity wise"}</li><li>{"Does the cost of the Bay change as per the capacities or is the cost constant for whatever capacity we want to install?"}</li><li>{"Who does to maintenance of the bay? MSEB or Us?"}</li><li>{"If there is already a bay at Substation do we have to install a separate bay?"}</li><li>{"How many bays are there in one substation?"}</li><li>{"How many bays can we add in one substation?"}</li><li>{"BOQ of the bay"}</li></ul><p><strong>{"Step Up Transformer"}</strong></p><ul><li>{"Is Step up Transformer of 11kV, 22kV, 33kV available in market?"}</li><li>{"What is the cost of these transformers? 11kV, 22kV, 33kV"}</li><li>{"Is there any difference in cost in same kVA transformer but different Voltages to which they are step up to?"}</li><li>{"Can we setup a single transformer of 3MVA and go on connecting 1000kW Solar plants to it? i.e. instead of adding transformers buy a single big transformer"}</li><li>{"BOQ of the Transformer"}</li><li>{"Is it necessary that the transformer work should be done by the electrical contractor only?"}</li><li>{"Is there any validity criteria for transformer load that we have setup?"}</li><li>{"Does the ownership of the transformer change after 1 year?"}</li><li>{"Separate transformer is need to be installed for load"}</li></ul></details>
          <details><summary>{"Fourth Week"}</summary><p><strong>{"Metering"}</strong></p><ul><li>{"Where are the meters installed?"}</li><li>{"If there is only 1 transformer of 2MW and 2 Solar Plants of 1MW each, where are the meters installed?"}</li><li>{"How is the generation divided between same SPV but two different consumers?"}</li><li>{"If there is a Solar Park where we have installed 7-8 projects, how is the reading taken?"}</li><li>{"Is there any problem of Power Factor"}</li><li>{"Generation meters are installed near the plant or the substation"}</li><li>{"Auxiliary transformer is installed for load, purpose, for separate meter is installed- where is the transformer connected?"}</li></ul><p><strong>{"Sub-station"}</strong></p><ul><li>{"What are the things to look if we want to connect our plant to that specific Substation Rural or 11KVA substation"}</li><li>{"Which sub-station (kVAs) is preferred to connect the Solar Park to?"}</li><li>{"Is there any difference in rates per Unit if we connect it to different substations"}</li><li>{"Process of Grid Connectivity"}</li><li>{"How much permission can we get on one sub-station to install solar?"}</li><li>{"What if the sub-station is under Maha Transco?"}</li><li>{"What if there is frequent load shedding on the sub-station"}</li><li>{"Which is the most preferred sub-station to install a Solar Park? 11KV, 22KV"}</li><li>{"What if the sub-station is of 5MW and usage on that sub-station is only 1MW? Does the electricity generated from the solar plant goes waste or it is utilized?"}</li><li>{"What if there is frequent power cuts on the sub-station?"}</li><li>{"Can we ask the sub-station in charge not to cut off the power during day time?"}</li></ul><p><strong>{"Charges/ Losses"}</strong></p><ul><li>{"How many types of Charges are applicable depending up on Sub-stations?"}</li><li>{"Cross-subsidy surcharge, Additional Surcharge, Wheeling Charges, Wheeling Losses?"}</li><li>{"Means the end consumer has to pay all the charges & the charges in Electricity Bill also?"}</li><li>{"How many types of Charges are applicable depending up Capex, Opex Projects?"}</li><li>{"Charges for Captive, Group Captive, Open Access"}</li><li>{"Is there any difference of losses depending up on kVA ratings i.e. 11kVA, 22kVA"}</li><li>{"Taxes for intra state?"}</li><li>{"What if the DISCOM companies are different like Tata Power, Torrent Power, Karnatak"}</li><li>{"Express Feeder Criteria?"}</li></ul><p><strong>{"Capex/ Opex"}</strong></p><ul><li>{"How much partnership is required to decide that the project is Opex or Capex"}</li><li>{"How much power is to be purchased by the customer to be a Capex Consumer"}</li><li>{"To be a Capex User is it necessary to be owner of the land? Or owner of the project is only necessary"}</li></ul><p><strong>{"SPV"}</strong></p><ul><li>{"What is a SPV?"}</li><li>{"Do we need to form a SPV to develop a solar park?"}</li><li>{"What are conditions of it?"}</li><li>{"How much time & money is required to do that?"}</li><li>{"Who gets the benefit of GST?"}</li><li>{"Who gets the benefit of Depreciation?"}</li><li>{"Can an existing company be considered as a SPV?"}</li></ul></details>
          <details><summary>{"Fifth Week"}</summary><p><strong>{"Time required developing a solar park"}</strong></p><ul><li>{"What things we need to do before developing a Solar Park?"}</li><li>{"What is Grid Connectivity?"}</li><li>{"For how much time is grid connectivity valid?"}</li><li>{"What if the time taken to develop the park goes beyond the time limit for Grid Connectivity"}</li><li>{"How much charges are required for Grid Connectivity?"}</li><li>{"Can I meet clients who want to purchase electricity from us? By keeping the permissions ready"}</li><li>{"Would be good if I get a PPA Agreement"}</li><li>{"Are there any nearby Solar Parks? Can we visit these parks?"}</li><li>{"Material List"}</li><li>{"Scope of Work"}</li><li>{"How many LA are required?"}</li><li>{"Weather Monitoring"}</li><li>{"What if we do not get resistance for earthing?"}</li><li>{"Is there any road width criteria"}</li></ul><p><strong>{"Regulations"}</strong></p><ul><li>{"How much % Banking Charges are applicable on Unit exported?Are units lapsed if they are not used in 15 min slot?"}</li><li>{"Or is it like Net-metering?"}</li><li>{"If I want to supply 5 plants of 200kW i.e. 1MW, do I have to use separate meters each or it will be divided only on paper?"}</li><li>{"What are the factors to see if the Load is HT or LT?"}</li></ul><p><strong>{"To get"}</strong></p><ul><li>{"Quotation of Solar Open AccessGeneration Report"}</li><li>{"Electricity Bills of the consumers purchasing power through Open Access"}</li><li>{"GRs we need to study"}</li><li>{"Companies dealing in Open Access"}</li><li>{"Project Reports"}</li><li>{"PPA Agreements of some customers"}</li><li>{"How big is the market"}</li><li>{"Can we start meeting Builders, Clients?"}</li><li>{"How much time is required to develop the whole project"}</li></ul><p><strong>{"Opportunities"}</strong></p><ul><li>{"Can we meet Housing Societies to opt for Open Access? Townships"}</li><li>{"Malls"}</li><li>{"Hospitals"}</li><li>{"IT Companies"}</li><li>{"Stone Crushers"}</li></ul><p><strong>{"Costing"}</strong></p><ul><li>{"Is there any kind of subsidy to install Open Access Plant?"}</li><li>{"Loan availability"}</li></ul></details>
        </WeekTabs>
        <a className="cta" href={"https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8"} target="_blank" rel="noreferrer" style={{"background": "rgb(212, 110, 95)", "color": "rgb(255, 255, 255)"}}>{"BOOK Your SEAt Today"}</a>
      </div>
      <div className="stack mw-instructors">
        <h2 style={{ color: "rgb(0, 0, 0)" }}>{"Meet Your Instructors"}</h2>
        <div className="split mw-instructor-grid" style={{"--n": 5}}>
          <figure><img src={upload("2025/04/MW-training-by-Budhey-sir.webp")} alt={"Mr. Sudhir Budhay"} loading="lazy" /><figcaption><strong>{"Mr. Sudhir Budhay"}</strong><br />{"Solar Evangelist"}<p>{"A Solar Power Project Consultant"}</p></figcaption></figure>
          <figure><img src={upload("2026/11/Ms.-Shubhashree-Chakraborty-1536x1338.jpeg")} alt={"Ms. Shubhashree Chakraborty"} loading="lazy" /><figcaption><strong>{"Ms. Shubhashree Chakraborty"}</strong><br />{"Associate Manager"}<p>{"NSEFI"}</p></figcaption></figure>
          <figure><img src={upload("2025/04/kamlesh-kararia-mw-solar-training.webp")} alt={"Mr. Kamlesh Kataria"} loading="lazy" /><figcaption><strong>{"Mr. Kamlesh Kataria"}</strong><br />{"Chief Operating Officer"}<p>{"Kalpa Power Private Limited"}</p></figcaption></figure>
          <figure><img src={upload("2025/04/Rahul-nalawade-mw-solar-training.webp")} alt={"Mr. Rahul Nalawade"} loading="lazy" /><figcaption><strong>{"Mr. Rahul Nalawade"}</strong><br />{"MD & CEO"}<p>{"SwayamUrja Renewable Energy"}</p></figcaption></figure>
          <figure><img src={upload("2025/08/ameya.jpg")} alt={"Mr. Amiya Krishna Panda"} loading="lazy" /><figcaption><strong>{"Mr. Amiya Krishna Panda"}</strong><br />{"Chief Instructor and CEO"}<p>{"HIRE"}</p></figcaption></figure>
        </div>
        <div className="split mw-instructor-grid" style={{"--n": 5}}>
          <figure><img src={upload("2025/08/raj-niranjan.jpg")} alt={"Raj Singh Niranjan"} loading="lazy" /><figcaption><strong>{"Raj Singh Niranjan"}</strong><br />{"Legal Adviser & Director"}<p>{"Dr. Gopal Energy Foundation (DGEF)"}</p></figcaption></figure>
          <figure><img src={upload("2026/11/3-3-1221x1536.png")} alt={"Dr. Surendra Bajpai"} loading="lazy" /><figcaption><strong>{"Dr. Surendra Bajpai"}</strong><br />{"CEO"}<p>{"Swastik Sustainable Services"}</p></figcaption></figure>
          <figure><img src={upload("2026/11/WhatsApp-Image-2026-11-14-at-7.03.57-AM-1-e1794733045504.jpeg")} alt={"MR. Ajmal Jamal"} loading="lazy" /><figcaption><strong>{"MR. Ajmal Jamal"}</strong><br />{"VP & Head"}<p>{"International Business Development"}</p></figcaption></figure>
          <figure><img src={upload("2025/08/1662108482555.jpeg")} alt={"Mr. Laxman Kanade"} loading="lazy" /><figcaption><strong>{"Mr. Laxman Kanade"}</strong><br />{"Head - Operations"}<p>{"B. U. Bhandari Energy Pvt. Ltd."}</p></figcaption></figure>
          <figure><img src={upload("2025/08/raman-laddha.jpg")} alt={"Mr. Raman Ladda"} loading="lazy" /><figcaption><strong>{"Mr. Raman Ladda"}</strong><br />{"Director"}<p>{"InfiSol Energy Limited"}</p></figcaption></figure>
        </div>
        <a className="cta" href={"https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8"} target="_blank" rel="noreferrer" style={{"background": "rgb(212, 110, 95)", "color": "rgb(255, 255, 255)"}}>{"BOOK Your SEAt Today"}</a>
      </div>
      <div className="mw-marquee" role="region" aria-label="MW solar training highlights">
        <div className="mw-marquee-track mw-marquee-track-reverse">
          <span>Learn to Lead Utility-Scale Projects ✦ MW Solar Training — Limited Seats Available ✦ Design, Execution & Policy Deep-Dive ✦ Limited Spots!</span>
          <span aria-hidden="true">Learn to Lead Utility-Scale Projects ✦ MW Solar Training — Limited Seats Available ✦ Design, Execution & Policy Deep-Dive ✦ Limited Spots!</span>
        </div>
      </div>
      <h2 className="mw-section-title mw-why-title">{"Why Should You Join This Training?"}</h2>
      <div className="split mw-why" style={{"--n": 2}}>
        <div className="stack">
          <VideoCover />
          <div className="split" style={{"--n": 2}}>
            <div className="stack" style={{"backgroundColor": "rgb(212, 110, 95)"}}>
              <div style={{ color: "rgb(255, 255, 255)" }}>{" "}<p>{"Scale Your Solar Dreams"}</p>{" "}</div>
              <div style={{ color: "rgb(255, 255, 255)" }}>{" "}<p>{"Scale your solar dreams by mastering MW projects for greater impact and business growth."}</p>{" "}</div>
            </div>
            <div className="stack" style={{"backgroundColor": "rgb(255, 231, 227)"}}>
              <div style={{ color: "rgb(12, 12, 12)" }}>{" "}<p>{"Tap into the MW Market"}</p>{" "}</div>
              <div style={{ color: "rgb(0, 0, 0)" }}>{" "}<p>{"Tap directly into the lucrative MW solar market and unlock significant business opportunities."}</p>{" "}</div>
            </div>
          </div>
        </div>
        <div className="stack">
          <div className="split" style={{"--n": 2}}>
            <div className="stack" style={{"backgroundColor": "rgb(255, 231, 227)"}}>
              <div style={{ color: "rgb(7, 7, 7)" }}>{" "}<p>{"Learn from the Best"}</p>{" "}</div>
              <div style={{ color: "rgb(48, 48, 48)" }}>{" "}<p>{"Learn invaluable insights and best practices directly from seasoned MW solar industry leaders."}</p>{" "}</div>
            </div>
            <div className="stack" style={{"backgroundColor": "rgb(212, 110, 95)"}}>
              <div style={{ color: "rgb(255, 255, 255)" }}>{" "}<p>{"Grow Your Solar Business"}</p>{" "}</div>
              <div style={{ color: "rgb(255, 255, 255)" }}>{" "}<p>{"Grow your solar business by acquiring the specialized skills needed for profitable large-scale projects."}</p>{" "}</div>
            </div>
          </div>
          <div className="stack" style={{"backgroundColor": "rgb(255, 231, 227)"}}>
            <div style={{ color: "rgb(0, 0, 0)" }}>{" "}<p>{"Network for MW Success"}</p>{" "}</div>
            <div style={{ color: "rgb(0, 0, 0)" }}>{" "}<p>{"Network with key industry experts to forge valuable connections for future growth and opportunities in the MW sector."}</p>{" "}</div>
          </div>
          <a className="cta" href={"https://pay.solarismypassion.com/checkout/product/2e136134-a15c-4fbd-b89a-7cd75086ffea?template=8"} target="_blank" rel="noreferrer" style={{"background": "rgb(212, 110, 95)", "color": "rgb(255, 255, 255)"}}>{"BOOK Your SEAt Today"}</a>
        </div>
      </div>
      <div className="split mw-faq" style={{"--n": 2}}>
        <h2 style={{ color: "rgb(7, 26, 52)" }}>{"Frequently Asked Questions"}</h2>
        <div className="stack">
          <div className="mw-qa"><h3>{"What is the course fee?"}</h3><p>{" The course fee is ₹45,000 + 18% GST "}</p></div>
          <div className="mw-qa"><h3>{"Who should attend these sessions?"}</h3><p>{" These sessions are ideal for solar energy professionals, project managers, engineers, and anyone interested in expanding their knowledge of solar power systems from small-scale (kW) to large-scale (MW) installations. "}</p></div>
          <div className="mw-qa"><h3>{"How long is the course?"}</h3><p>{" The course runs for 7 weeks, with detailed modules designed to provide you comprehensive knowledge. "}</p></div>
          <div className="mw-qa"><h3>{"What are the prerequisites for enrolling in this course?"}</h3><p>{" A basic understanding of solar energy systems is recommended. However, the course is structured to accommodate both beginners and experienced professionals. "}</p></div>
          <div className="mw-qa"><h3>{"Are there any certifications provided upon completion?"}</h3><p>{" Yes, participants will receive a certificate of completion, which can enhance their professional credentials in the solar energy sector. "}</p></div>
          <div className="mw-qa"><h3>{"What support is available after the course?"}</h3><p>{" Post-course support includes access to our network of industry experts, continuous learning resources, and guidance for implementing what you’ve learned in real-world projects. "}</p></div>
          <div className="mw-qa"><h3>{"How do I enroll in the course?"}</h3><p>{" You can enroll by filling out the registration form on our website and completing the payment process. "}</p></div>
          <div className="mw-qa"><h3>{"How do I contact support if I have more questions?"}</h3><p>{" For any additional questions or support, you can reach out to us on this number 7753072967. "}</p></div>
        </div>
      </div>
    </div>
  );
}