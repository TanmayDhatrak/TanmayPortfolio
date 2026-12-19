/* Adapted from zer0spin's Blue Team Edition social.config.ts and projects.ts. See LICENSE.txt. */
const socialConfig = {
  /**
   * LinkedIn profile
   * Get your LinkedIn username from your profile URL:
   * https://linkedin.com/in/YOUR-USERNAME
   */
  linkedin: {
    username: 'tanmay-dhatrak-348234193',
    url: 'https://www.linkedin.com/in/tanmay-dhatrak-348234193/',
    label: 'LinkedIn',
  },

  /**
   * GitHub profile
   * Your GitHub username
   */
  github: {
    username: 'Dtanmay-02',
    url: 'https://github.com/Dtanmay-02',
    label: 'GitHub',
  },

  email:{url:'mailto:tanmaydhatrak@gmail.com', label:'Email'},
};

const projects=[
 {title:"OpenSOC-AI 2.0",status:"In development",tags:["Security operations","Detection engineering"],description:"A prototype for grouping related security alerts and tracing an AI-assisted summary back to the events behind it.",detail:[
 ["The question","When several alerts arrive together, which ones belong to the same investigation? The design starts with related accounts, hosts and timestamps."],
 ["Planned workflow","Normalize events, apply detection rules, then group matches into a timeline. Each proposed finding should link back to the supporting records so an analyst can check it."],
 ["Evaluation plan","Replay labeled scenarios, count missed detections and false positives, and check each summary against its source events. No accuracy or production-readiness claims yet."]]},
 {title:"Network segmentation",status:"UAB coursework",tags:["Cisco Packet Tracer","VLANs"],description:"A Cisco 2960 lab that separates six devices into three networks and checks which hosts can communicate.",detail:[
 ["Lab setup","Three gaming hosts used VLAN 10, two work hosts used VLAN 20, and one office host used VLAN 30. Each group had a separate subnet."],
 ["Verification","Check switch port membership, then compare a ping inside the gaming VLAN with a ping from gaming to work. The lab has no default gateway or inter-VLAN routing."],
 ["Interpretation","A failed cross-network ping alone cannot prove a firewall blocked the packet. Here, the topology provides no route between the subnets."]]},
 {title:"Health record management",status:"Published research",paper:"https://www.ijaresm.com/application-for-health-record-management-system",tags:["REST API","Authorization"],description:"A four-person project to build a health records backend with authentication and permission checks.",detail:[
 ["My role","I led the student team and worked on the backend and REST API. Separating the API from the interface allowed different clients to use the same service."],
 ["Security focus","Authentication establishes who is making a request. Authorization determines whether that identity should have access to a particular record."],
 ["Next test","I would test the same read operation using an authorized account, an account with the wrong permissions and an unauthenticated request."]]}
];

const cases=[
 {id:"access",title:"Who still has access?",topic:"Identity security",icon:"fingerprint",summary:"A temporary payroll assignment ended. Check whether access ended with it.",heading:"Which event needs escalation?",context:"Mina’s approved payroll access expired at 08:00 UTC. The register lists no extension. These events occurred on the same morning.",rows:[["07:55","Payroll read","Allowed"],["08:00","Approval expired","Recorded"],["08:10","Account sign-in","Success"],["08:11","Payroll read","Allowed"]],options:["The read at 07:55","The sign-in at 08:10","The read at 08:11"],correct:2,finding:"The 08:11 read succeeded after approval expired. A successful sign-in alone says nothing about payroll permissions.",limit:"The logs show an access mismatch. They do not establish intent or identify the person using the account.",next:"Check the current group membership and any approved exception with the data owner. If access is stale, request removal and verify it with a repeat test.",query:"let expiry = datetime(2026-10-05 08:00:00);\nAccessEvents\n| where Account == 'Mina' and Action == 'Payroll read'\n| where Result == 'Allowed' and TimeGenerated >= expiry\n| project TimeGenerated, Account, Action, Result"},
 {id:"signin",title:"Two cities, one sign-in",topic:"Threat detection",icon:"radar",summary:"Two locations appear minutes apart. Decide whether the account is at risk.",heading:"What explains the location change?",context:"A sign-in alert places one account in two cities. The VPN inventory lists 203.0.113.7 as an approved New York exit. Both sign-ins report device LT-14.",rows:[["14:02","Sign-in · Birmingham","Success"],["14:04","LT-14 · VPN session","Connected"],["14:05","Exit · 203.0.113.7","Assigned"],["14:06","Sign-in · New York","203.0.113.7"]],options:["Travel is confirmed","The VPN likely changed the apparent location","The password was definitely stolen"],correct:1,finding:"The New York sign-in uses the exit assigned one minute earlier. That makes the VPN a plausible explanation for the location jump.",limit:"A familiar device ID and matching exit address do not rule out a stolen session.",next:"Correlate session IDs, check the authentication method and review subsequent activity. Document the VPN match before closing or escalating.",query:"SigninLogs\n| where IPAddress == '203.0.113.7'\n| project TimeGenerated, UserPrincipalName,\n          IPAddress, DeviceDetail, ResultType\n| order by TimeGenerated asc"},
 {id:"network",title:"The missing first reply",topic:"Network analysis",icon:"network",summary:"The first ping fails, then three succeed. Trace what changed along the path.",heading:"What should you check first?",context:"In this reconstruction of a packet analysis lab, PC0 pings a host on a different subnet. PC0 starts without a hardware address for its gateway.",rows:[["09:20:00","First echo request","Timeout"],["09:20:01","Gateway ARP entry","Learned"],["09:20:02","Second request","Reply"],["09:20:04","Requests 3 and 4","2 replies"]],options:["Initial gateway address resolution","A permanent routing failure","A sustained network outage"],correct:0,finding:"The first reply is missing while PC0 learns its gateway’s MAC address. Later requests succeed once that mapping is available.",limit:"The timing supports address resolution as an explanation. A timeout on its own cannot identify the cause.",next:"Capture ARP and ICMP together. Repeat the ping with the ARP entry present and compare the first reply with the initial run.",query:"arp || icmp",language:"Wireshark display filter"}
];
