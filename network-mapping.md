### 🧾 Network Flow Features Table

|No.|Name|Description|Type|
|---|---|---|---|
|1|`scip`|Source IP address|String/IP|
|2|`sport`|Source port number|Integer|
|3|`dstip`|Destination IP address|String/IP|
|4|`dsport`|Destination port number|Integer|
|5|`proto`|Transaction protocol|String|
|6|`state`|Connection state (e.g., ACC, CLO, CON, ECO, ECR, FIN, etc.)|String|
|7|`dur`|Record total duration|Float|
|8|`sbytes`|Source to destination transaction bytes|Integer|
|9|`dbytes`|Destination to source transaction bytes|Integer|
|10|`sttl`|Source to destination Time-To-Live (TTL) value|Integer|
|11|`dttl`|Destination to source TTL value|Integer|
|12|`sloss`|Source packets retransmitted or dropped|Integer|
|13|`dloss`|Destination packets retransmitted or dropped|Integer|
|14|`service`|Application service (e.g., http, ftp, smtp, ssh, dns, etc.)|String|
|15|`Sload`|Source bits per second|Float|
|16|`Dload`|Destination bits per second|Float|
|17|`Spkts`|Source to destination packet count|Integer|
|18|`Dpkts`|Destination to source packet count|Integer|
|19|`swin`|Source TCP window advertisement value|Integer|
|20|`dwin`|Destination TCP window advertisement value|Integer|
|21|`stcpb`|Source TCP base sequence number|Integer|
|22|`dtcpb`|Destination TCP base sequence number|Integer|
|23|`smeansz`|Mean of flow packet size transmitted by source|Float|
|24|`dmeansz`|Mean of flow packet size transmitted by destination|Float|
|25|`trans_depth`|Pipelined depth of HTTP request/response transaction|Integer|
|26|`res_bdy_len`|Uncompressed size of data transferred from HTTP server|Integer|
|27|`Sjit`|Source jitter (in milliseconds)|Float|
|28|`Djit`|Destination jitter (in milliseconds)|Float|
|29|`Stime`|Timestamp of record start time|Datetime|
|30|`Ltime`|Timestamp of last record time|Datetime|
|31|`Sintpkt`|Source inter-packet arrival time (ms)|Float|
|32|`Dintpkt`|Destination inter-packet arrival time (ms)|Float|
|33|`tcprtt`|TCP round-trip time (`synack` + `ackdat`)|Float|
|34|`synack`|Time between SYN and SYN_ACK packets|Float|
|35|`ackdat`|Time between SYN_ACK and ACK packets|Float|
|36|`is_sm_ips_ports`|Binary flag: 1 if source/destination IPs and ports are equal; else 0|Binary (0/1)|
|37|`ct_state_tl`|Count of states based on TTL ranges|Integer|
|38|`ct_flw_http_mthd`|Number of flows using HTTP methods like GET or POST|Integer|
|39|`is_ftp_login`|Binary flag: 1 if FTP session has user and password; else 0|Binary (0/1)|
|40|`ct_ftp_cmd`|Number of flows with FTP command usage|Integer|
|41|`ct_srv_src`|No. of connections with same service and source IP in last 100 connections|Integer|
|42|`ct_srv_dst`|No. of connections with same service and destination IP|Integer|
|43|`ct_dst_ltm`|No. of connections to same destination IP in last 100 connections|Integer|
|44|`ct_src_ltm`|No. of connections from same source IP in last 100 connections|Integer|
|45|`ct_src_dport_ltm`|No. of connections from source IP to same destination port in last 100 connections|Integer|
|46|`ct_dst_sport_ltm`|No. of connections to destination IP from same source port in last 100 connections|Integer|
|47|`ct_dst_src_ltm`|No. of connections between same source and destination IPs in last 100 connections|Integer|
|48|`attack_cat`|Attack category: Fuzzers, Analysis, Backdoors, DoS, Exploits, Generic, Reconnaissance, Shellcode, Worms, etc.|Nominal|
|49|`Label`|Binary label: 0 for normal, 1 for attack|Binary (0/1)|
