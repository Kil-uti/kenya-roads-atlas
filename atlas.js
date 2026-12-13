"use strict";
const $ = id => document.getElementById(id);
const ns = "http://www.w3.org/2000/svg";
const palette = ["#486679","#618998","#77ada7","#9bc8ab","#c9dd92","#f0d170"];
const groups = {central:["018","019","020","021","022"],ukambani:["015","016","017"]};
const blocs = {
  "Mt. Kenya and Aberdares": [12,13,14,18,19,20,21,22,31,32],
  "Lake Region": [26,29,35,36,37,38,39,40,41,42,43,44,45,46],
  "North Rift": [23,24,25,26,27,28,29,30],
  "Coast": [1,2,3,4,5,6],
  "South Eastern": [15,16,17],
  "Frontier Counties": [4,5,7,8,9,10,11,23,24,25],
  "Narok–Kajiado": [33,34]
};
const mountName = "Mt. Kenya and Aberdares";
const politicalGroups = {
  "Former Central Province (5)": [18,19,20,21,22],
  "Mt. Kenya and Aberdares (10)": [12,13,14,18,19,20,21,22,31,32],
  "Kalenjin-core (6 counties)": [27,28,29,30,35,36],
  "Kalenjin + West Pokot (7)": [24,27,28,29,30,35,36],
  "Ukambani / South Eastern (3)": [15,16,17],
  "Lake Region excl. Kalenjin-core (11)": [26,37,38,39,40,41,42,43,44,45,46],
  "Coast (6)": [1,2,3,4,5,6],
  "North Eastern & Upper Eastern (5)": [7,8,9,10,11]
};
const regimePeriods = [
  {name:"Kenyatta (1963–78)", start:1963, end:1978},
  {name:"Moi single-party (1979–91)", start:1979, end:1991},
  {name:"Moi multiparty (1992–2002)", start:1992, end:2002},
  {name:"Kibaki (2003–11)", start:2003, end:2011},
  {name:"2012–2026 (see ledger)", start:2012, end:2026}
];
// Burgess et al. (Harvard Dataverse file 2828691) and KNBS census tables.
// District populations follow the census years below; expenditure runs from 1963 to 2011 in constant 2000 USD.
const investmentCensusYears = [1962,1969,1979,1989,1999,2009];
const investmentNationalPopulation = [8633700, 10943000, 15327000, 21445000, 28126958, 37724850];
const investmentDistricts = [
  {"name":"Mombasa","province":"Coast","counties":[1],"population":[179600,247000,341000,462000,643060,938500],"expenditure":[276212.25,271620.3125,270676.3125,128549.2578125,140715.328125,188973.9375,218026.203125,1464596.75,1080041.375,322005.09375,422140.875,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,57212.23046875,0.0,0.0,0.0,0.0,0.0,0.0,7360.50341796875,0.0,0.0,0.0,2866067.75,366.82415771484375,0.0,12153781.0]},
  {"name":"Kwale","province":"Coast","counties":[2],"population":[157800,206000,288000,383000,490973,649588],"expenditure":[579287.25,3418890.0,2692350.25,4625017.0,882191.25,1960682.125,2291321.25,4007711.0,3417248.5,5056484.0,6249765.5,5480649.5,974094.5,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,463054.4375,438554.875,542369.5,596364.5,496417.03125,120597.6484375,207386.5625,89795.46875,81286.0390625,94899.6953125,103173.625,111211.90625,93112.28125,334067.0,100488.1875,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,14304908.0,244.54945373535156,0.0,5401681.0]},
  {"name":"Kilifi","province":"Coast","counties":[3],"population":[247800,308000,431000,592000,815994,1108770],"expenditure":[283272.6875,1313961.5,1396063.5,3455168.75,2408707.25,1895068.25,1912469.5,3037145.5,1928212.125,2218594.0,4593048.0,6861271.5,3211152.75,315369.78125,310328.6875,0.0,0.0,0.0,0.0,0.0,0.0,231527.21875,182731.203125,180789.84375,170389.859375,321211.03125,121604.6484375,362926.5,258696.46875,214182.265625,64157.54296875,99205.40625,90725.9765625,127499.4296875,257814.453125,84410.078125,0.0,0.0,0.0,0.0,0.0,89198.4453125,117871.96875,0.0,0.0,16766624.0,5135905.0,4587106.0,10803362.0]},
  {"name":"Tana River","province":"Coast","counties":[4],"population":[42700,51000,92000,128000,178609,240008],"expenditure":[16051.474609375,15784.6240234375,0.0,0.0,0.0,0.0,0.0,150544.25,178965.421875,0.0,1487752.625,940353.9375,973153.9375,992386.6875,976523.6875,1395032.875,1346181.25,1273748.0,856313.75,1615664.625,1147793.75,817022.4375,3187393.25,1960316.875,3884921.5,2440389.0,8976867.0,4362341.0,6500059.5,4019207.0,1791233.125,1710362.5,8820.3486328125,407896.21875,763632.125,3685236.5,0.0,0.0,0.0,0.0,0.0,150972.1875,0.0,0.0,0.0,6993511.0,1956395.5,917421.1875,9452941.0]},
  {"name":"Lamu","province":"Coast","counties":[5],"population":[23000,22000,42000,57000,71215,101483],"expenditure":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,16707.693359375,0.0,29163.9609375,19398.392578125,125711.7734375,6699.2119140625,170480.15625,5933151.5,0.0,2709679.25,2474593.0,5445685.0,2475311.5,0.0,0.0,181831.28125,122.27472686767578,0.0,6752101.0]},
  {"name":"Taita","province":"Coast","counties":[6],"population":[90200,111000,148000,207000,241942,284516],"expenditure":[69611.5546875,610881.25,1256638.5,1380542.5,1506259.125,2363700.25,2154924.25,2807194.75,2466663.0,2073643.375,688937.6875,83674.0390625,73896.8125,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,347290.8125,0.0,0.0,0.0,0.0,0.0,103693.28125,14538.314453125,169023.359375,40432.6171875,68947.7578125,110823.0546875,143548.109375,1437929.0,83740.1484375,10514812.0,20503330.0,13162360.0,6730893.0,0.0,2062759.5,2593183.25,0.0,0.0,3615432.75,489.0989074707031,5504527.0,14854623.0]},
  {"name":"Garissa","province":"North Eastern","counties":[7],"population":[80600,64000,129000,125000,262694,375968],"expenditure":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,463454.90625,435959.0,422467.125,1374697.5,475149.84375,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,41585.5,47810.59375,15073.2275390625,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,6357737.0,4891111.0,4036653.25,2025630.375]},
  {"name":"Wajir","province":"North Eastern","counties":[8],"population":[100300,86000,139000,123000,309268,399432],"expenditure":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,300167.75,282359.375,273621.03125,215109.21875,431765.65625,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,74804.859375,34102.6640625,13398.423828125,0.0,0.0,0.0,0.0,0.0,116693.2578125,353615.90625,0.0,308555.78125,3375958.0,366.82415771484375,0.0,20256304.0]},
  {"name":"Mandera","province":"North Eastern","counties":[9],"population":[88000,95000,106000,124000,246063,618966],"expenditure":[0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,192814.21875,0.0,34102.6640625,10048.818359375,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,2201311.75,917421.1875,14044369.0]},
  {"name":"Marsabit","province":"Eastern","counties":[10],"population":[37500,52000,96000,129000,172481,291075],"expenditure":[0.0,0.0,0.0,1145635.25,1107482.75,4418345.0,5898336.0,2141760.0,6531139.0,6143659.0,4762824.0,3721461.5,717081.3125,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,178788.4375,65334.0234375,316961.75,23910.3515625,148617.265625,547852.0,28824.10546875,28758.50390625,125711.7734375,28471.65234375,0.0,85490.625,0.0,0.0,0.0,0.0,58935.984375,0.0,0.0,171658.90625,49032.16015625,6421949.0,27008404.0]},
  {"name":"Isiolo","province":"Eastern","counties":[11],"population":[54600,30000,43000,70000,98971,143211],"expenditure":[0.0,0.0,0.0,111200.7109375,107497.453125,492045.125,724840.5,599762.25,918779.1875,901789.4375,615754.5,235709.765625,45419.671875,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,11324.119140625,4138.39892578125,20075.701171875,1514.7589111328125,21358.11328125,70702.2109375,1825.6639404296875,1821.509033203125,33433.98046875,31821.2578125,0.0,5414.724609375,0.0,0.0,0.0,471487.875,1355527.75,8971051.0,7626671.0,13474164.0,1345021.875,1009163.3125,2444260.5]},
  {"name":"Meru","province":"Eastern","counties":[12,13],"population":[393700,597000,830000,1145000,1400257,1720501],"expenditure":[249873.484375,245719.40625,124190.78125,189623.34375,848799.125,2868560.75,8029934.5,5808291.5,4982825.5,5191093.0,8744657.0,36259852.0,5795640.5,1584052.0,1356310.125,1551643.375,3291919.25,11885419.0,14809634.0,17209226.0,12039415.0,6830053.0,6121495.5,3435007.0,477091.625,386913.28125,1834836.625,1499138.375,243843.4375,70069.2109375,38736.7890625,73389.1875,20697.46875,164198.46875,127383.4765625,15073.2275390625,0.0,3721.123779296875,24745.9296875,309324.125,0.0,0.0,235743.9375,14970056.0,11854693.0,25384326.0,26876106.0,20678766.0,27346008.0]},
  {"name":"Embu","province":"Eastern","counties":[14],"population":[215400,179000,263000,370000,443409,515959],"expenditure":[64660.96875,63586.0,25209.07421875,123822.515625,454255.8125,1023608.875,286389.5625,1114070.5,1351634.375,2040568.25,1392679.75,1255110.5,1343578.5,1009183.25,993051.75,620657.375,404270.8125,0.0,0.0,0.0,347290.8125,578818.0,548193.625,361579.6875,425974.6875,468676.09375,255667.015625,266491.75,197550.03125,77415.2734375,130320.015625,9920.541015625,174983.765625,135788.75,76898.1640625,54598.578125,0.0,0.0,0.0,0.0,0.0,0.0,117871.96875,4789139.0,159691.421875,4577570.5,20909100.0,14495254.0,14854623.0]},
  {"name":"Kitui","province":"Eastern","counties":[15],"population":[284700,343000,464000,653000,810779,1012236],"expenditure":[20188.453125,19852.826171875,0.0,303580.25,270187.875,494584.34375,735673.625,2434558.75,1042671.25,1208171.0,2608377.5,2407360.75,2305782.25,2067267.875,2034223.0,2127477.0,2332255.5,2144483.0,1464955.25,3964054.0,3584205.25,4913340.5,2026125.5,1805730.75,1371980.875,1457131.5,1410373.875,1533481.5,997735.4375,1158157.0,470752.96875,489676.90625,1204666.125,10327704.0,6904451.5,4481773.0,2641320.75,2883280.75,24745.9296875,1744588.125,0.0,707231.8125,884039.75,7627990.5,6387657.0,3026282.75,8669522.0,3486200.5,19581094.0]},
  {"name":"Machakos","province":"Eastern","counties":[16,17],"population":[571600,707000,1023000,1402000,1661927,1982074],"expenditure":[411505.21875,675877.5625,3294957.0,6901257.0,6534473.0,5374289.0,1541859.0,1172833.0,14170034.0,14066624.0,7627986.0,4607653.5,7902935.5,7920247.0,9123278.0,4230562.0,4073744.5,1640500.375,1165711.125,5677837.5,2866424.75,2301619.0,2425539.25,2210770.25,1409417.25,1215373.375,1875872.375,5542240.5,5195672.0,4678480.5,1933974.125,4411937.0,3226764.25,3169964.5,2747008.25,1942196.75,5795155.5,8240860.0,8712629.0,28017630.0,30806782.0,21646874.0,23745534.0,19757268.0,69800472.0,37879396.0,49806456.0,3944911.0,47804876.0]},
  {"name":"Nyandarua","province":"Central","counties":[18],"population":[90000,177000,233000,345000,468458,596053],"expenditure":[112594.7578125,110722.90625,62777.61328125,51517.5859375,49801.921875,282924.46875,557842.4375,1561111.125,2332359.75,3065653.0,4068842.75,267756.90625,2869615.0,3139310.75,6204568.5,2537731.5,2490296.5,575413.125,145065.53125,0.0,0.0,902956.125,548193.625,1265528.875,1363118.875,1733079.375,1145677.75,1148921.5,480619.59375,347723.625,65494.16015625,28769.568359375,68049.2421875,190104.234375,236043.90625,115561.40625,0.0,153774.984375,0.0,148475.59375,49491.859375,94297.578125,2221886.75,0.0,111624.3125,3814642.5,12350040.0,17247556.0,30249412.0]},
  {"name":"Nyeri","province":"Central","counties":[19],"population":[274500,361000,486000,607000,647887,693354],"expenditure":[449496.46875,442023.71875,363061.0,2659930.25,4076150.5,2186015.5,542121.375,419939.21875,921612.125,2787007.25,7124299.0,6894490.0,6866337.5,8741760.0,12280525.0,5870618.0,6215300.0,2204525.0,2471552.5,5157008.5,3496060.5,5151480.5,3015064.75,2312862.5,1192729.0,3177069.0,4347545.5,5464636.0,1984907.375,663835.9375,163735.390625,264382.40625,19442.642578125,318514.625,467224.84375,300612.0625,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1586644.25,1088105.5,4717441.0,26778772.0,22018108.0,39702356.0]},
  {"name":"Kirinyaga","province":"Central","counties":[20],"population":[158000,217000,291000,392000,454090,527880],"expenditure":[291353.59375,1100150.375,1187065.25,1188240.25,1923499.625,1337051.5,707221.0625,867712.6875,642246.4375,624288.375,662106.9375,360049.375,2982966.0,3128411.5,2235831.25,876740.625,1131640.5,512302.5625,0.0,0.0,0.0,231527.21875,274096.8125,1031749.5,1022339.1875,370852.71875,1380843.125,860654.1875,637975.4375,301274.4375,147027.703125,313985.125,146326.09375,341324.03125,524724.25,379990.6875,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1449564.0,10638022.0,9908149.0,10668319.0]},
  {"name":"Muranga","province":"Central","counties":[21],"population":[349100,445000,648000,858000,907446,942101],"expenditure":[76147.9765625,74882.0390625,66937.1796875,531159.1875,1323249.5,1464059.25,1777243.25,3218865.75,6474695.0,6368709.5,5650894.0,4217171.5,4273298.5,2033453.875,2349182.0,4073281.0,6192354.5,6481032.5,2118194.5,4859250.5,185460.234375,266256.28125,274096.8125,668922.4375,1363118.875,2492305.5,2171963.75,1830186.375,1236611.875,612225.8125,243932.3125,256942.015625,439958.1875,452589.71875,589578.875,333758.75,0.0,0.0,0.0,0.0,0.0,0.0,0.0,9301333.0,5190003.5,12693857.0,19513332.0,14548466.0,46724536.0]},
  {"name":"Kiambu","province":"Central","counties":[22],"population":[452000,476000,686000,914000,1204009,1622363],"expenditure":[150158.515625,147662.1875,149293.875,1244342.875,1732235.375,2703035.5,4769476.5,7357932.5,9180827.0,5961939.0,1877991.125,7338046.0,13387067.0,5500143.5,7762847.0,6475219.0,3693539.5,6928743.5,6173650.5,6265134.5,10515813.0,16840192.0,8357518.5,7495649.5,3113397.5,4226051.0,3313280.5,9773136.0,9043476.0,5907840.5,3311280.0,3466008.5,5634869.5,4550062.5,2141656.25,3649019.75,1172508.875,1281458.125,0.0,0.0,0.0,61016.796875,1060847.75,16772807.0,8224715.0,16428392.0,49424172.0,62604824.0,46143856.0]},
  {"name":"Turkana","province":"Rift Valley","counties":[23],"population":[159300,165000,143000,184000,389319,854991],"expenditure":[0.0,0.0,16307.078125,64396.98046875,0.0,0.0,0.0,1832619.0,4786320.5,4617802.5,2330673.25,2091851.0,2519209.75,3279845.5,3103286.75,10551175.0,0.0,3347134.0,4460252.0,5076407.5,13430596.0,3841457.75,8367351.0,8774365.0,9101696.0,8133712.5,9166661.0,2938682.25,44614.6640625,23224.58203125,0.0,497515.125,1232831.0,1350027.5,809044.5625,1138894.875,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,2123484.25,0.0,0.0,0.0]},
  {"name":"West Pokot","province":"Rift Valley","counties":[24],"population":[59000,82000,159000,225000,305583,512572],"expenditure":[0.0,0.0,16307.078125,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,878900.4375,976560.875,8961806.0,5276030.0,5518007.5,5748533.0,3290362.75,2497206.0,1737684.25,762298.5,440135.78125,334577.78125,355730.5,295511.34375,234178.890625,172894.109375,93563.078125,159224.6875,357486.8125,492200.46875,258258.109375,330773.59375,0.0,0.0,0.0,0.0,0.0,32478.57421875,0.0,0.0,0.0,2021760.375,122.27472686767578,0.0,2700840.5]},
  {"name":"Samburu","province":"Rift Valley","counties":[25],"population":[56600,70000,77000,109000,135565,223897],"expenditure":[0.0,0.0,16307.078125,277460.84375,268220.71875,1070065.625,1428503.625,518706.625,1581756.125,1487913.625,1153496.75,901294.875,173664.25,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,43300.5859375,15823.5947265625,99854.2734375,670916.875,286170.03125,843260.375,97194.5390625,1139830.875,1317633.125,1324769.25,0.0,456400.5625,185594.484375,0.0,0.0,11787.197265625,0.0,0.0,0.0,0.0,5086750.5,3816472.25,10047126.0]},
  {"name":"Trans Nzoia","province":"Rift Valley","counties":[26],"population":[86100,124000,260000,394000,568498,818539],"expenditure":[90103.3828125,88605.4375,66553.0078125,0.0,0.0,0.0,0.0,0.0,0.0,0.0,333873.59375,0.0,2639070.25,1705557.625,4304203.0,3363429.25,4124105.0,3159795.0,5520195.0,143519.28125,111068.2265625,1492743.875,1096387.25,858751.75,340779.71875,292010.03125,301494.125,466619.75,465226.0625,290307.28125,142015.390625,237100.9375,202293.671875,328452.03125,183128.28125,245664.796875,0.0,0.0,0.0,0.0,0.0,125469.875,117871.96875,0.0,0.0,1801358.75,7752217.0,6421949.0,6076890.5]},
  {"name":"Uasin Gishu","province":"Rift Valley","counties":[27],"population":[95100,191000,301000,446000,613386,893609],"expenditure":[21374.388671875,21832.685546875,32998.3203125,65053.828125,133917.375,1367438.5,2348624.0,2527968.25,3013939.75,4087697.75,3738884.25,5438812.5,1470519.75,473054.65625,558591.625,186197.203125,0.0,0.0,240033.171875,6522456.5,3346242.0,2881691.75,2978518.75,1717503.5,681559.4375,1387047.625,3232017.0,8217692.5,10134915.0,4566211.0,2896780.0,5056995.5,5871677.5,8244317.0,384490.8125,8712661.0,4180037.0,1026149.75,2907647.0,2227133.75,0.0,58935.984375,2887863.25,0.0,0.0,76292.84375,342369.21875,4403622.0,4726470.5]},
  {"name":"Elgeyo Marakwet","province":"Rift Valley","counties":[28],"population":[161000,159000,149000,216000,282793,369902],"expenditure":[0.0,0.0,16307.078125,0.0,0.0,0.0,6831.791015625,73638.9375,60636.94921875,23656.615234375,0.0,0.0,363464.84375,0.0,0.0,0.0,0.0,0.0,0.0,517148.5,3341183.0,3124830.0,3563258.25,5260984.0,16166591.0,6716230.0,8853074.0,2469974.0,2044771.25,652223.6875,325465.875,371028.25,194426.40625,329772.65625,134070.265625,547660.625,238335.75,0.0,0.0,0.0,0.0,0.0,117871.96875,2841048.25,838348.0,2721111.5,366.82415771484375,0.0,17555462.0]},
  {"name":"Nandi","province":"Rift Valley","counties":[29],"population":[125100,209000,299000,398000,568998,752665],"expenditure":[279604.5625,274956.21875,149240.890625,187781.59375,667619.6875,1644628.875,1521579.625,1755260.875,1539528.125,1970820.25,6690551.5,3990415.0,2977101.25,635495.375,500125.71875,0.0,0.0,0.0,276581.96875,7399834.0,3538425.5,5224203.0,1573315.625,1175134.0,851949.375,1182640.625,537865.5,508097.0625,413914.34375,289662.15625,62820.92578125,67459.6796875,115489.2890625,1530533.25,2231718.25,3578049.5,1765927.625,4756772.5,2673426.5,5753428.5,3588160.0,10718098.0,1768079.5,7130835.0,889002.125,5658386.0,2567769.0,5504527.0,7427311.5]},
  {"name":"Baringo","province":"Rift Valley","counties":[30],"population":[130000,162000,204000,348000,400571,555441],"expenditure":[0.0,0.0,16307.078125,0.0,0.0,0.0,159859.359375,258582.515625,2675266.75,3456675.0,1050993.75,720651.0625,1851813.875,0.0,0.0,0.0,6064062.0,11347502.0,5682766.5,8439879.0,6756670.0,7755663.5,5299205.0,7159277.0,1789093.625,1861563.875,2713447.25,4194393.0,3762857.75,3910116.5,563049.25,3216735.5,4799610.0,3569304.25,1541640.875,1004881.8125,338087.375,7144.7060546875,24745.9296875,247459.3125,0.0,1051877.75,0.0,0.0,0.0,127154.734375,49643.53515625,366968.46875,17825548.0]},
  {"name":"Laikipia","province":"Rift Valley","counties":[31],"population":[66600,66000,135000,219000,316791,398992],"expenditure":[30255.099609375,29752.1171875,33183.77734375,0.0,0.0,0.0,34852.36328125,375535.96875,309249.46875,220432.71875,1448028.625,9981417.0,440767.65625,1674153.0,3631671.0,4004797.75,9255578.0,6697659.0,5649228.0,523554.1875,694581.625,0.0,701687.8125,863935.0,436198.0625,342625.5625,386813.34375,679536.25,347209.15625,359981.03125,119292.9375,166169.078125,263123.875,312960.875,510871.25,198743.171875,0.0,0.0,0.0,0.0,0.0,0.0,235743.9375,3361220.75,1429174.375,2886412.5,5747352.0,5229447.5,18905882.0]},
  {"name":"Nakuru","province":"Rift Valley","counties":[32],"population":[257500,291000,523000,849000,1176233,1602636],"expenditure":[297710.71875,292761.375,173694.875,45335.47265625,107323.1484375,208667.671875,284309.375,816636.5,9999749.0,20420286.0,15176700.0,4698481.5,802875.5,42461.38671875,522314.1875,2482629.5,6644439.0,9733749.0,7749227.0,11937036.0,19390404.0,16626547.0,14071674.0,9128997.0,4505108.0,2613975.75,1531895.25,1515650.375,3342957.0,2403912.5,3164359.75,3994252.25,4990315.5,4120938.5,6669076.0,5633638.0,3473269.75,2610939.75,1849226.0,1408353.0,0.0,1099934.0,21654862.0,43757520.0,117047040.0,25120894.0,38918336.0,18715394.0,14854623.0]},
  {"name":"Narok","province":"Rift Valley","counties":[33],"population":[110100,125000,210000,434000,529711,850292],"expenditure":[0.0,0.0,16307.078125,128536.375,124255.796875,1474597.625,1168531.75,1488302.125,1510636.25,1583829.25,1024144.375,1408150.5,814625.125,83686.5234375,1029329.1875,0.0,3296106.5,1472332.0,1062894.25,1273964.375,27482.27734375,1150048.875,1057586.125,1226832.625,1022339.1875,455915.25,2325810.0,2645943.5,1250659.375,3119308.0,1102583.125,3331813.5,2689654.25,5247061.0,6558410.5,6467372.0,5879276.5,4626774.5,3322673.25,4883133.5,3093241.5,3253694.5,1412683.125,0.0,0.0,14124773.0,5869675.5,11559508.0,37136556.0]},
  {"name":"Kajiado","province":"Rift Valley","counties":[34],"population":[68400,86000,149000,259000,395905,686992],"expenditure":[15403.3486328125,15147.2734375,274173.53125,765306.5625,482481.0,7783540.5,7616094.0,2411877.5,4774119.5,3794910.0,866618.8125,209185.09375,80614.7109375,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,274096.8125,271184.75,255584.796875,876030.0625,5987673.5,7725149.5,4583845.0,2441806.75,2052038.875,1085307.125,2247509.5,1263104.25,2177939.0,2156656.75,59314.1953125,27107.7734375,0.0,4022165.5,3713793.25,6544941.5,11303696.0,897817.5,51659236.0,32775918.0,18195212.0,15596161.0,46184372.0]},
  {"name":"Kericho","province":"Rift Valley","counties":[35,36],"population":[375700,479000,633000,901000,1151163,1481761],"expenditure":[589988.25,2886999.75,2322573.0,4518298.5,869740.75,1347840.125,2286694.75,3673441.5,5547376.0,4989016.0,3702722.0,2881884.5,3075558.75,693819.75,661608.375,207343.015625,154350.59375,970772.375,1995939.125,3905573.0,6620668.5,6220157.0,2983540.0,1459382.625,2415405.75,1792561.875,3143293.5,2486874.0,1438928.75,5122937.5,2665879.75,4825351.5,407128.90625,2211416.75,2738577.25,391903.90625,2151.470703125,1282441.375,0.0,0.0,0.0,117871.96875,0.0,0.0,0.0,635773.6875,14184111.0,66000092.0,45475748.0]},
  {"name":"Kakamega","province":"Western","counties":[37,38],"population":[600200,783000,1031000,1464000,1785821,2265963],"expenditure":[1367243.75,4161404.75,3520143.0,6635091.5,2224577.25,2987688.5,2766147.75,2856039.75,3202590.5,4427125.5,10041566.0,8379252.0,6386532.5,3941132.0,1346801.625,723953.375,529265.5625,469489.4375,573687.375,261777.09375,1620690.5,4290525.5,4779184.5,4205681.5,6727944.5,2112634.25,1019565.125,570178.25,195640.390625,2507611.75,1749083.0,3166152.25,3872258.25,3798240.25,7416728.0,7045948.5,3029667.75,1485966.125,3593109.0,1855944.75,1237296.5,235743.9375,117871.96875,1907992.0,0.0,9434882.0,12106297.0,3669684.75,27683614.0]},
  {"name":"Bungoma","province":"Western","counties":[39],"population":[241900,345000,504000,679000,1005094,1374477],"expenditure":[179489.6875,176505.734375,114017.0703125,400278.78125,182461.796875,2023971.625,1905364.875,989517.1875,1782239.5,1331851.125,789110.0,1396804.25,3994701.0,4572843.0,4576262.0,2104649.25,2555655.5,42813.125,115132.8515625,0.0,0.0,617851.1875,1250944.875,1353606.0,2473108.5,3032432.25,5552510.0,6128823.5,5646523.0,3513608.0,2131780.0,854543.0625,420360.0,1196678.25,96702.109375,73691.3359375,0.0,0.0,0.0,0.0,0.0,0.0,0.0,906818.1875,87351.2109375,6585244.0,11310657.0,8880637.0,10128152.0]},
  {"name":"Busia","province":"Western","counties":[40],"population":[172400,200000,298000,402000,548163,743592],"expenditure":[37067.32421875,36451.09375,109592.578125,728342.6875,659066.1875,621866.375,461083.375,117050.4453125,255802.234375,373512.875,3508595.25,1818027.75,1251113.5,166408.015625,28897.806640625,0.0,17926.521484375,0.0,0.0,0.0,0.0,463054.4375,1189580.125,225987.28125,425974.6875,644032.5,1301745.5,1344486.125,1223457.25,1249365.125,41769.234375,270434.9375,653509.1875,736154.625,456407.96875,649372.0625,0.0,0.0,0.0,0.0,0.0,0.0,754380.625,5045701.0,6792187.5,4252578.0,6359018.5,9449438.0,14854623.0]},
  {"name":"Siaya","province":"Nyanza","counties":[41],"population":[176747,383000,475000,639000,712305,841746],"expenditure":[253762.234375,249543.515625,83681.40625,132644.90625,185935.484375,49115.10546875,0.0,0.0,0.0,331712.125,7714789.0,4039155.0,3103552.25,369720.625,737570.5625,673369.8125,875269.375,802839.5625,865416.4375,2466678.25,1236262.75,1431428.5,0.0,632764.4375,851949.375,803027.5625,566808.9375,875171.3125,662776.125,778668.625,361220.34375,283231.46875,1748751.75,1190273.375,1072716.25,1310095.25,0.0,0.0,0.0,0.0,0.0,1532335.625,1661994.75,5131219.0,9661619.0,15803808.0,13695134.0,7247627.0,27008404.0]},
  {"name":"Kisumu","province":"Nyanza","counties":[42],"population":[617800,401000,482000,664000,788539,968451],"expenditure":[1048131.0,4860145.5,3897550.75,8737640.0,1552736.875,5201909.5,12013244.0,11047124.0,10106591.0,4599976.0,1774136.375,591843.1875,3383076.75,1912591.5,3867179.25,3619053.0,4785503.5,4715555.5,2706608.75,3967943.75,4793715.0,4447255.5,1303761.625,1065174.0,907196.5625,657022.5625,446211.34375,362926.5,332670.84375,233536.078125,113612.3203125,134423.328125,390186.21875,910597.8125,732408.8125,544877.0625,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1888521.125,5576393.0,4374123.0,244.54945373535156,45558324.0,26771734.0]},
  {"name":"South Nyanza","province":"Nyanza","counties":[43,44],"population":[304853,663000,818000,1067000,1401975,1880106],"expenditure":[28062.501953125,15540.5322265625,40390.15234375,0.0,624615.75,2069772.625,2059017.625,2911427.75,2554760.0,2565862.5,1741926.375,184082.875,235126.234375,0.0,0.0,0.0,0.0,341536.75,1262838.25,4319322.0,1884631.5,2316816.25,1754219.5,903949.125,2129873.25,3285112.75,11055274.0,1244319.375,894533.9375,3002735.0,2035199.625,7649729.5,7779903.0,10425897.0,6810169.5,5207767.5,210296.234375,20503.330078125,0.0,0.0,0.0,0.0,0.0,0.0,0.0,1966659.875,17852476.0,18531908.0,33760504.0]},
  {"name":"Kisii","province":"Nyanza","counties":[45,46],"population":[534700,675000,870000,1137000,1438822,1749927],"expenditure":[156212.296875,153615.3125,198837.71875,1962987.5,3681557.25,3987085.5,3907909.5,6089458.5,3823257.5,2961935.25,4215050.0,7226090.0,7205490.5,1651080.75,2152632.0,0.0,1321284.0,4248382.0,3988455.0,4223354.5,120695.125,1201496.5,913656.0625,1039541.5,2896627.75,2029469.625,1956094.0,2197260.75,1455541.875,2583799.25,2979113.25,244045.3125,306901.71875,518445.71875,1841672.125,1926327.5,1079520.75,256291.625,742377.9375,2474593.0,4701726.5,5657854.5,2475311.5,5608495.0,15052482.0,16059644.0,20701476.0,11311987.0,33760504.0]},
  {"name":"Nairobi","province":"Nairobi","counties":[47],"population":[343500,509000,828000,1325000,2082191,3134261],"expenditure":[644555.0,1770223.875,669941.375,642797.8125,637726.0625,378353.21875,644836.9375,1580331.875,4442892.0,4590518.5,1610672.375,1023551.0625,7099005.5,7288586.5,5731901.0,3041221.25,6352826.5,1280756.375,1945917.0,0.0,3176768.5,4102877.5,3786360.75,3219180.0,2684301.5,1122314.25,1406168.625,826733.0625,1407197.625,1309608.375,923997.625,2447448.0,3786030.0,2991762.5,1494327.875,234472.4375,0.0,0.0,0.0,0.0,0.0,107163.515625,942975.75,214874.859375,1933991.0,18691746.0,35374808.0,57944324.0,37717236.0]}
];
const investment = {benchmark:"census",period:"regime",grouping:"bloc",region:mountName,fy:2025,trace:false};
const investmentCoverageEnd = 2026; // last year considered in this edition's coverage audit
const economy = {network:"class_c",groups:"province",benchmark:"all"};
// County codes outside the atlas's ten-county Mt. Kenya bloc, grouped by former province.
const outsideProvinces = {
  "Coast":[1,2,3,4,5,6], "Eastern (outside Mt. Kenya)":[10,11,15,16,17],
  "Nairobi":[47], "North Eastern":[7,8,9], "Nyanza":[41,42,43,44,45,46],
  "Rift Valley (outside Mt. Kenya)":[23,24,25,26,27,28,29,30,33,34,35,36],
  "Western":[37,38,39,40]
};
const regional = {network:"class_c",metric:"index",peers:5,section:""};
const peerCounts = [3,5,7];
const measures = {
  capita:{name:"Paved km per 10,000 residents",short:"km / 10k residents",method:"Paved kilometres divided by total residents, multiplied by 10,000.",calc:(r,k)=>10000*r[k]/r.population_2025},
  rural_capita:{name:"Paved km per 10,000 rural residents",short:"km / 10k rural",method:"Paved kilometres divided by estimated 2025 rural residents (KNBS 2025 projection scaled by KNBS 2019 Census Vol. II county rural share), multiplied by 10,000. Nairobi and Mombasa are 100% urban.",calc:(r,k)=>r.rural_population_2025_est>0?10000*r[k]/r.rural_population_2025_est:NaN},
  area:{name:"Paved km per 100 km²",short:"km / 100 km²",method:"Paved kilometres divided by census land area, multiplied by 100.",calc:(r,k)=>100*r[k]/r.land_km2},
  share:{name:"Share of Class C network paved",short:"% paved",method:"Paved rural Class C kilometres divided by total rural Class C kilometres, multiplied by 100.",calc:r=>100*r.class_c_paved_km/r.class_c_total_km},
  index:{name:"Population and land index",short:"× Kenya",method:"Divide paved kilometres by the square root of residents times land area. Divide again by Kenya’s pooled index. Kenya equals 1.",calc:(r,k)=>r[k]/Math.sqrt(r.population_2025*r.land_km2)/(national[k]/Math.sqrt(national.population_2025*national.land_km2))},
  gcp:{name:"Paved km per KSh billion of GCP",short:"km / KSh bn",method:"Paved kilometres divided by 2024 gross county product, expressed in billions of Kenyan shillings.",calc:(r,k)=>1000*r[k]/r.gcp_2024_ksh_million},
  km:{name:"Total paved kilometres",short:"km",method:"Sum of the paved kilometres recorded or estimated for the chosen network.",calc:(r,k)=>r[k]}
};
const schema = {county:"County name",county_code:"Three-digit county code, stored as text",population_2025:"Projected total residents",population_2019_rural:"2019 Census rural residents (KNBS Vol. II)",rural_population_2025_est:"Estimated 2025 rural residents (2019 rural share × 2025 projection)",land_km2:"Census land area in km²",gcp_2024_ksh_million:"Nominal 2024 GCP in KSh millions",class_c_total_km:"All rural Class C kilometres",class_c_paved_km:"Paved rural Class C kilometres",mapped_paved_km:"Estimated paved kilometres in the 2023 mapped network"};
const nums = Object.keys(schema).slice(2);
const examples = {
  rank:"SELECT county, class_c_paved_km,\n       class_c_total_km,\n       ROUND(100.0 * class_c_paved_km /\n             class_c_total_km, 1) AS paved_pct\nFROM counties\nWHERE class_c_total_km >= 100\nORDER BY paved_pct DESC;",
  groups:"WITH regions AS (\n  SELECT CASE\n    WHEN county_code BETWEEN '018' AND '022' THEN 'Former Central Province'\n    WHEN county_code BETWEEN '015' AND '017' THEN 'Ukambani'\n    ELSE 'Other counties' END AS region, *\n  FROM counties\n)\nSELECT region, COUNT(*) AS counties,\n       ROUND(10000.0 * SUM(class_c_paved_km) /\n             SUM(population_2025), 2) AS km_per_10000\nFROM regions\nGROUP BY region\nORDER BY km_per_10000 DESC;",
  density:"SELECT county, population_2025,\n       ROUND(land_km2, 0) AS land_km2,\n       class_c_paved_km, class_c_total_km\nFROM counties\nWHERE population_2025 BETWEEN 1000000 AND 1400000\nORDER BY population_2025;"
};
const s={tab:"explore",network:"class_c",metric:"capita",bench:"kenya",ids:new Set(),sort:"value",desc:true,find:"",only:false,sql:examples.rank};
let features=[],rows=[],national={},byCode=new Map(),visible=[],lastSQL=null,worker=null,timeLimit=null,zoom=1,toastTimer;
const textEl=(tag,content)=>{const e=document.createElement(tag);e.textContent=content;return e};
const keyText=v=>v.toLowerCase().replace(/[^a-z0-9]/g,"");
const fmt=(v,n=2)=>Number.isFinite(Number(v))?Number(v).toLocaleString("en-KE",{maximumFractionDigits:n}):"—";
const kmKey=()=>s.network+"_paved_km";
const value=r=>measures[s.metric].calc(r,kmKey());
function pool(set){
  const result=Object.fromEntries(nums.map(k=>[k,0]));
  for(const r of set)for(const k of nums)result[k]+=r[k];
  return result;
}
function number(v){return fmt(v,s.metric==="km"||s.metric==="share"?1:2)}
function cuts(){
  if(s.metric==="index")return [.25,.5,1,2,4];
  if(s.metric==="share")return [5,15,30,45,60];
  if(s.metric==="km")return s.network==="mapped"?[150,350,650,1000,1600]:[25,75,125,200,300];
  if(s.metric==="area")return s.network==="mapped"?[1,3,10,25,50]:[.1,.5,2,5,10];
  if(s.metric==="gcp")return s.network==="mapped"?[1,2,3,4,5]:[.1,.25,.5,.75,1];
  if(s.metric==="rural_capita")return s.network==="mapped"?[4,7,10,15,25]:[.5,1,2,3.5,5];
  return s.network==="mapped"?[3,5,7,10,15]:[.25,.5,1,2,3];
}
function groupTitle(){
  if(!s.ids.size||s.ids.size===47)return "All Kenya";
  if(s.ids.size===1)return byCode.get([...s.ids][0]).county;
  for(const [k,ids] of Object.entries(groups))if(ids.length===s.ids.size&&ids.every(id=>s.ids.has(id)))return k==="central"?"Former Central Province":"Ukambani";
  return s.ids.size+" selected counties";
}
function stateURL(){
  const u=new URL(location.href),p=new URLSearchParams();
  if(s.tab==="history"){
    p.set("benchmark",investment.benchmark);p.set("period",investment.period);
    if(investment.trace)p.set("fy",investment.fy);
    p.set("groups",investment.grouping);p.set("region",investment.region);
  }
  if(s.tab==="economy"){
    p.set("network",economy.network);p.set("groups",economy.groups);
    if(economy.benchmark!=="all")p.set("benchmark",economy.benchmark);
  }
  if(s.tab==="regions"){
    p.set("network",regional.network);p.set("measure",regional.metric);
    if(regional.section)p.set("section",regional.section);
    if(regional.peers!==5)p.set("peers",regional.peers);
  }
  if(s.tab==="query")p.set("sql",s.sql);
  if(s.tab==="explore"){
    p.set("network",s.network);p.set("measure",s.metric);p.set("benchmark",s.bench);
    if(s.ids.size)p.set("counties",[...s.ids].sort().join(","));
    if(s.find)p.set("find",s.find);
    if(s.only)p.set("selected","1");
    p.set("order",s.sort+"."+ (s.desc?"desc":"asc"));
  }
  u.hash=s.tab+(p.size?"?"+p.toString():"");return u.href;
}
function track(){history.replaceState(null,"",stateURL())}
function readURL(){
  const hash=location.hash.slice(1),pos=hash.indexOf("?");
  const tab=pos<0?hash:hash.slice(0,pos);s.tab=["findings","explore","query","sources","regions","economy","history"].includes(tab)?tab:"findings";
  regional.section="";
  if(s.tab==="history"){
    const params=new URLSearchParams(pos<0?"":hash.slice(pos+1));
    const fy=Number(params.get("fy"));
    investment.trace=traceYears.includes(fy);
    investment.fy=investment.trace?fy:2025;
    investment.benchmark=params.get("benchmark")==="fixed"?"fixed":"census";
    const pr=params.get("period");investment.period=["regime","independence","calendar"].includes(pr)?pr:"regime";
    const gr=params.get("groups");investment.grouping=["bloc","province","historical"].includes(gr)?gr:"bloc";
    const regions=investmentRegions(investment.grouping);
    investment.region=Object.hasOwn(regions,params.get("region"))?params.get("region"):Object.keys(regions)[0];
  }
  if(s.tab==="economy"){
    const params=new URLSearchParams(pos<0?"":hash.slice(pos+1));
    economy.network=params.get("network")==="mapped"?"mapped":"class_c";
    const eg=params.get("groups");economy.groups=["province","bloc","historical"].includes(eg)?eg:"province";
    economy.benchmark=params.get("benchmark")==="outside-capital"?"outside-capital":"all";
  }
  if(pos<0)return;
  const p=new URLSearchParams(hash.slice(pos+1));
  if(s.tab==="regions"){
    regional.network=p.get("network")==="mapped"?"mapped":"class_c";
    regional.metric=regionMetricKeys().includes(p.get("measure"))?p.get("measure"):"index";
    const peers=Number(p.get("peers"));
    regional.peers=peerCounts.includes(peers)?peers:5;
    regional.section=p.get("section")==="density"?"density":"";
  }
  if(s.tab==="query"&&p.has("sql"))s.sql=p.get("sql").slice(0,16000);
  if(s.tab!=="explore")return;
  s.network=p.get("network")==="mapped"?"mapped":"class_c";
  s.metric=Object.hasOwn(measures,p.get("measure"))?p.get("measure"):"capita";
  if(s.metric==="share"&&s.network==="mapped")s.metric="capita";
  s.bench=p.get("benchmark")==="rest"?"rest":"kenya";
  s.ids=new Set((p.get("counties")||"").split(",").filter(id=>byCode.has(id)));
  s.find=(p.get("find")||"").slice(0,100);s.only=p.get("selected")==="1";
  const [sort,dir]=(p.get("order")||"value.desc").split(".");
  s.sort=["value","km","county","people"].includes(sort)?sort:"value";s.desc=dir!=="asc";
}
const workbenchTabs = ["explore","regions","economy","history","query"];
let dataReady = false;
function syncShellNav(){
  const inWb = workbenchTabs.includes(s.tab);
  const dest = s.tab === "findings" ? "findings" : s.tab === "sources" ? "sources" : "explore";
  document.querySelectorAll(".view").forEach(v=>{v.hidden=v.id!==s.tab});
  document.querySelectorAll("[data-dest]").forEach(a=>{if(a.dataset.dest===dest)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  document.querySelectorAll("[data-tab]").forEach(a=>{if(a.dataset.tab===s.tab)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  const wbBar = $("workbench-bar");
  if(wbBar) wbBar.hidden = !inWb;
  const wbSel = $("wb-mobile-select");
  if(wbSel && inWb) wbSel.value = s.tab;
  const pnav = $("primary-nav"), ntog = $("nav-toggle");
  if(pnav) pnav.classList.remove("open");
  if(ntog) ntog.setAttribute("aria-expanded","false");
}
function setHistoryMode(mode){
  const isLedger = mode === "ledger";
  if($("hist-panel-wrap")) $("hist-panel-wrap").hidden = isLedger;
  if($("hist-ledger-wrap")) $("hist-ledger-wrap").hidden = !isLedger;
  if($("hist-tab-panel")) $("hist-tab-panel").setAttribute("aria-selected", String(!isLedger));
  if($("hist-tab-ledger")) $("hist-tab-ledger").setAttribute("aria-selected", String(isLedger));
}
const findingsAnchors = new Set(["atlas-intro","ch-density","ch-econ","ch-hist"]);
function page(){
  const prevTab = s.tab;
  const rawHash = location.hash.slice(1).split("?")[0];
  readURL();
  syncShellNav();
  if(findingsAnchors.has(rawHash)){
    requestAnimationFrame(()=>{const el=$(rawHash);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});});
  } else if(!(s.tab==="regions"&&regional.section==="density") && (prevTab!==s.tab || window.scrollY>0)){
    requestAnimationFrame(()=>window.scrollTo({top:0,behavior:"instant"}));
  }
  if(!dataReady){
    $("loading").hidden = (s.tab === "findings" || s.tab === "sources");
    return;
  }
  $("loading").hidden = true;
  if($("sql").value!==s.sql){$("sql").value=s.sql;invalidateSQL();}
  if(s.tab==="explore")render();
  if(s.tab==="history"){
    setHistoryMode(investment.trace ? "ledger" : "panel");
    renderInvestment();
  }
  if(s.tab==="economy")renderEconomy();
  if(s.tab==="regions"){
    renderRegions();
    if(regional.section==="density")requestAnimationFrame(focusDensity);
  }
}
const outsideMountains = "Rest of Kenya (outside Mt. Kenya)";
function investmentRegions(grouping) {
  if (grouping === "province") {
    const names = [...new Set(investmentDistricts.map(d => d.province))].sort();
    return Object.fromEntries(names.map(name => [name, investmentDistricts.filter(d => d.province === name)]));
  }
  if (grouping === "historical") {
    return Object.fromEntries(Object.entries(politicalGroups).map(([name, codes]) =>
      [name, investmentDistricts.filter(d => d.counties.every(c => codes.includes(c)))]));
  }
  const groups = Object.fromEntries(Object.entries(blocs).map(([name, codes]) =>
    [name, investmentDistricts.filter(d => d.counties.every(c => codes.includes(c)))]));
  groups.Nairobi = investmentDistricts.filter(d => d.province === "Nairobi");
  groups[outsideMountains] = investmentDistricts.filter(d => !groups[mountName].includes(d));
  return groups;
}
const traceSources = {
  "c14": "https://libraryir.parliament.go.ke/server/api/core/bitstreams/9c4d81f5-d077-4eb6-b469-52db0636a9db/content",
  "c15": "https://libraryir.parliament.go.ke/server/api/core/bitstreams/359683a7-7e03-477d-b9bd-05736828a741/content",
  "c16": "https://libraryir.parliament.go.ke/server/api/core/bitstreams/700e1fa6-e7e2-4890-a4bc-73d9eaa005d2/content",
  "c17": "https://libraryir.parliament.go.ke/server/api/core/bitstreams/4bd0e780-fab8-4c17-b02a-52f17f372c7e/content",
  "c18": "https://bomet.go.ke/wp-content/uploads/2019/08/ANNUAL-IMPLEMENTATION-REPORT-2017-2018.pdf",
  "c25": "https://bomet.go.ke/wp-content/uploads/2026/03/CGBIRR.pdf",
  "kt": "https://documents1.worldbank.org/curated/en/566301450872521249/pdf/Kenya-National-Urban-Transport-Improvement-Project-audited-financial-statement-year-ending-June-30-2014.pdf",
  "n21": "https://newsite.treasury.go.ke/sites/default/files/Reports/Reports/ENERGY-INFRASTRUCTURE-ICT-SECTOR-REPORT_28.09.2021-Revised.pdf",
  "n22": "https://newsite.treasury.go.ke/sites/default/files/Sector%20Budget%20Reports/Energy-Infrastructure-ICT-SECTOR-Report-.pdf",
  "n23": "https://newsite.treasury.go.ke/sites/default/files/Sector%20Budget%20Reports/ENERGY-INFRASTRUCTURE-AND-ICT-SECTOR-WORKING-GROUP-REPORT.pdf",
  "n24": "https://www.treasury.go.ke/sites/default/files/Sector%20Budget%20Reports/2025.26-Energy-Infrastructure-and-ICT-Sector-Report.pdf",
  "n25": "https://www.treasury.go.ke/sites/default/files/NEW/Final-E.I.I-Sector-Report-18.11.-2025.pdf",
  "n26": "https://www.treasury.go.ke/sites/default/files/Sector%20Budget%20Reports/2027-2028/FINAL%20EII%20Sector%20Report%2002.10.2026.pdf",
  "t111": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/Energy-Infrastructure-and-ICT-Sector-Report-DRAFT.pdf-0.93648000%201671465853.pdf",
  "t80": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/ENERGY-INFRASTRUCTURE-ICT-SECTOR-REPORT.pdf-0.21873500%201671464623.pdf",
  "t170": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/Energy-ICT-and-Infrasctructure-Sector.pdf-0.79375200%201671521869.pdf",
  "t230": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/EnergyPhysical-Infrastructure-ICT-Sector-Report.pdf-0.84575900%201674027224.pdf",
  "t262": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/Energy-Infrastructure-And-Information-Communications-Technology-EII-Sector-Report-2.pdf-0.10193800%201674044690.pdf",
  "t274": "https://bajetiyetu.treasury.go.ke/uploads/budget-docs/ENERGY-INFRASTRUCTURE-AND-INFORMATION-COMMUNICATIONS-TECHNOLOGY-SECTOR.pdf-0.30543300%201674048146.pdf"
};
const traceVotes = [[2012,62717,"t230",30],[2013,49458,"t262",34],[2014,63283,"t274",62],[2015,76985,"t274",62],[2016,75946,"t274",62],[2017,107306,"t111",88],[2018,88308,"t80",97],[2019,105228,"n21",92],[2020,171334,"n21",92],[2021,128597,"n21",92],[2022,130595,"n24",94],[2023,90263,"n25",82],[2024,82308,"n26",87],[2025,120773,"n26",87],[2026,173513,"n26",87]];
const traceRecords = [
  [2013,"national","P124109-8.6",[],"Kenya Transport Sector Support Project · construction of roads (note 8.6)",null,432.14513655,"kt",32],
  [2013,"national","T262-1",[6],"Voi - Mwatate - Wundanyi",null,702.0,"t262",132],
  [2013,"national","T262-12",[29],"Chepterit - Baraton University – Kimondi",null,118.0,"t262",139],
  [2013,"national","T262-16",[40],"Enjinja-Bumala",null,604.0,"t262",142],
  [2013,"national","T262-17",[41],"Ndori- Ng'iya & Kogelo Access",null,350.0,"t262",142],
  [2013,"national","T262-18",[41],"Rangala-Siaya- Bondo",null,41.0,"t262",143],
  [2013,"national","T262-2",[28,30],"Lot 1: Loruk- Barpelo",null,750.0,"t262",132],
  [2013,"national","T262-20",[43],"Kendu Bay-Homa Bay",null,501.0,"t262",144],
  [2013,"national","T262-21",[43],"Homa Bay-Mbita",null,522.0,"t262",145],
  [2013,"national","T262-22",[43],"Mbita cause way Bridge",null,50.0,"t262",146],
  [2013,"national","T262-23",[43,44],"Rodi Kopany - Karungu",null,210.0,"t262",146],
  [2013,"national","T262-24",[44],"Kehancha-Suna - Masara",null,300.0,"t262",147],
  [2013,"national","T262-28",[7],"Garissa-Dadaab- Liboi (A3)",null,0.0,"t262",148],
  [2013,"national","T262-3",[7],"Modika - Nuno (phase II)",null,155.0,"t262",133],
  [2013,"national","T262-30",[2],"Mwabugu - Mamba (A14)",null,0.0,"t262",149],
  [2013,"national","T262-31",[8,10],"Wajir - Buna - Moyale",null,20.0,"t262",149],
  [2013,"national","T262-32",[13,14],"Ena-Ishiara Chiakariga",null,0.0,"t262",149],
  [2013,"national","T262-33",[16],"Kangundo -Mwala",null,7.0,"t262",150],
  [2013,"national","T262-35",[22],"Ngewa - Kibichoi - Jn D397 (Ichaweri) (RUIRU)",null,0.0,"t262",151],
  [2013,"national","T262-39",[35,36],"Bomet-Litein",null,0.0,"t262",151],
  [2013,"national","T262-40",[37,39],"Mumias – Bungoma",null,0.0,"t262",152],
  [2013,"national","T262-41",[39],"Malakisi – Lwakhakha",null,9.0,"t262",152],
  [2013,"national","T262-42",[43,44],"Rongo - Homa Bay",null,10.0,"t262",152],
  [2013,"national","T262-43",[32],"Lanet-Ndundori",null,400.0,"t262",153],
  [2013,"national","T262-45",[10],"Merille-Marsarbit",null,1501.0,"t262",154],
  [2013,"national","T262-46",[10],"Marsarbit-Turbi",null,2981.0,"t262",154],
  [2013,"national","T262-47",[14,16,20,21],"Kenol-Sagana",null,0.0,"t262",155],
  [2013,"national","T262-48",[10],"Turbi-Moyale",null,1480.0,"t262",155],
  [2013,"national","T262-5",[12,13],"Chiakariga - Meru",null,450.0,"t262",134],
  [2013,"national","T262-51",[27],"Eldoret Town Bypass",null,0.0,"t262",156],
  [2013,"national","T262-55",[6],"Mwatate – Taveta",null,46.0,"t262",158],
  [2013,"national","T262-58",[22],"NBI - THIKA Road Lot 3",null,2811.0,"t262",159],
  [2013,"national","T262-59",[17,34],"Emali-Oloitoktok",null,252.0,"t262",159],
  [2013,"national","T262-6",[15],"Thua Bridge",null,50.0,"t262",135],
  [2013,"national","T262-7",[18,32],"Oljororok - Ndundori Road",null,160.0,"t262",136],
  [2013,"national","T262-8",[18],"Magumu - Njambini",null,60.0,"t262",136],
  [2013,"national","T262-9",[19,20],"Kutus -Kerugoya - Karatina",null,200.0,"t262",137],
  [2014,"county","CoB-15-roadconstruction",[15],"Road construction",null,182,"c14",109],
  [2014,"county","CoB-21-roadgradingandconstruction",[21],"Road grading and construction",null,304,"c14",148],
  [2014,"county","CoB-22-roadconstructionandrehabilitation",[22],"Road construction and rehabilitation",null,201.2,"c14",91],
  [2014,"county","CoB-34-roadconstruction",[34],"Road construction",null,80.2,"c14",80],
  [2014,"county","CoB-4-roadconstruction",[4],"Road construction",null,44.7,"c14",186],
  [2014,"county","CoB-44-roadconstruction",[44],"Road construction",null,168,"c14",141],
  [2014,"county","CoB-45-roadconstructionandgrading",[45],"Road construction and grading",null,248,"c14",102],
  [2014,"county","CoB-9-roadconstruction",[9],"Road construction",null,351,"c14",130],
  [2014,"national","P124109-8.6",[],"Kenya Transport Sector Support Project · construction of roads (note 8.6)",null,1549.45086168,"kt",32],
  [2014,"national","T262-1",[6],"Voi - Mwatate - Wundanyi",null,852.0,"t262",132],
  [2014,"national","T262-12",[29],"Chepterit - Baraton University – Kimondi",null,287.0,"t262",139],
  [2014,"national","T262-16",[40],"Enjinja-Bumala",null,376.0,"t262",142],
  [2014,"national","T262-17",[41],"Ndori- Ng'iya & Kogelo Access",null,152.0,"t262",142],
  [2014,"national","T262-18",[41],"Rangala-Siaya- Bondo",null,173.0,"t262",143],
  [2014,"national","T262-2",[28,30],"Lot 1: Loruk- Barpelo",null,596.0,"t262",132],
  [2014,"national","T262-20",[43],"Kendu Bay-Homa Bay",null,194.0,"t262",144],
  [2014,"national","T262-21",[43],"Homa Bay-Mbita",null,562.0,"t262",145],
  [2014,"national","T262-22",[43],"Mbita cause way Bridge",null,95.0,"t262",146],
  [2014,"national","T262-23",[43,44],"Rodi Kopany - Karungu",null,144.0,"t262",146],
  [2014,"national","T262-24",[44],"Kehancha-Suna - Masara",null,429.0,"t262",147],
  [2014,"national","T262-28",[7],"Garissa-Dadaab- Liboi (A3)",null,28.0,"t262",148],
  [2014,"national","T262-3",[7],"Modika - Nuno (phase II)",null,294.0,"t262",133],
  [2014,"national","T262-30",[2],"Mwabugu - Mamba (A14)",null,7.0,"t262",149],
  [2014,"national","T262-31",[8,10],"Wajir - Buna - Moyale",null,65.0,"t262",149],
  [2014,"national","T262-32",[13,14],"Ena-Ishiara Chiakariga",null,113.0,"t262",149],
  [2014,"national","T262-33",[16],"Kangundo -Mwala",null,13.0,"t262",150],
  [2014,"national","T262-35",[22],"Ngewa - Kibichoi - Jn D397 (Ichaweri) (RUIRU)",null,5.0,"t262",151],
  [2014,"national","T262-39",[35,36],"Bomet-Litein",null,84.0,"t262",151],
  [2014,"national","T262-40",[37,39],"Mumias – Bungoma",null,3.0,"t262",152],
  [2014,"national","T262-41",[39],"Malakisi – Lwakhakha",null,6.0,"t262",152],
  [2014,"national","T262-42",[43,44],"Rongo - Homa Bay",null,6.0,"t262",152],
  [2014,"national","T262-43",[32],"Lanet-Ndundori",null,319.0,"t262",153],
  [2014,"national","T262-45",[10],"Merille-Marsarbit",null,3012.0,"t262",154],
  [2014,"national","T262-46",[10],"Marsarbit-Turbi",null,3442.0,"t262",154],
  [2014,"national","T262-47",[14,16,20,21],"Kenol-Sagana",null,3.0,"t262",155],
  [2014,"national","T262-48",[10],"Turbi-Moyale",null,3669.0,"t262",155],
  [2014,"national","T262-5",[12,13],"Chiakariga - Meru",null,496.0,"t262",134],
  [2014,"national","T262-51",[27],"Eldoret Town Bypass",null,1.0,"t262",156],
  [2014,"national","T262-55",[6],"Mwatate – Taveta",null,664.0,"t262",158],
  [2014,"national","T262-58",[22],"NBI - THIKA Road Lot 3",null,0.0,"t262",159],
  [2014,"national","T262-59",[17,34],"Emali-Oloitoktok",null,569.0,"t262",159],
  [2014,"national","T262-6",[15],"Thua Bridge",null,73.0,"t262",135],
  [2014,"national","T262-7",[18,32],"Oljororok - Ndundori Road",null,325.0,"t262",136],
  [2014,"national","T262-8",[18],"Magumu - Njambini",null,150.0,"t262",136],
  [2014,"national","T262-9",[19,20],"Kutus -Kerugoya - Karatina",null,38.0,"t262",137],
  [2015,"county","CoB-16-constructionofaccessroads",[16],"Construction of access roads",null,700,"c15",165],
  [2015,"county","CoB-23-constructionofroadsanddrifts",[23],"Construction of roads and drifts",null,726.4,"c15",277],
  [2015,"county","CoB-3-constructionofaccessroads",[3],"Construction of access roads",null,404.6,"c15",120],
  [2015,"county","CoB-36-constructionofroadsbridgesandculverts",[36],"Construction of roads, bridges and culverts",null,424.5,"c15",52],
  [2015,"county","CoB-39-constructionofroadsandbridges",[39],"Construction of roads and bridges",null,706.96,"c15",58],
  [2015,"county","CoB-44-ombohospitallooproadupgrade",[44],"Ombo Hospital loop road upgrade",null,83.7,"c15",193],
  [2015,"county","CoB-47-constructionofaccessroadsongoingprojects",[47],"Construction of access roads (ongoing projects)",null,217.12,"c15",209],
  [2015,"county","CoB-8-wajirtownroadtarmacking",[8],"Wajir town road tarmacking",null,964,"c15",292],
  [2015,"national","T262-1",[6],"Voi - Mwatate - Wundanyi",null,572.0,"t262",132],
  [2015,"national","T262-12",[29],"Chepterit - Baraton University – Kimondi",null,827.0,"t262",139],
  [2015,"national","T262-16",[40],"Enjinja-Bumala",null,686.0,"t262",142],
  [2015,"national","T262-17",[41],"Ndori- Ng'iya & Kogelo Access",null,82.0,"t262",142],
  [2015,"national","T262-18",[41],"Rangala-Siaya- Bondo",null,116.0,"t262",143],
  [2015,"national","T262-2",[28,30],"Lot 1: Loruk- Barpelo",null,1376.0,"t262",132],
  [2015,"national","T262-20",[43],"Kendu Bay-Homa Bay",null,164.0,"t262",144],
  [2015,"national","T262-21",[43],"Homa Bay-Mbita",null,912.0,"t262",145],
  [2015,"national","T262-22",[43],"Mbita cause way Bridge",null,200.0,"t262",146],
  [2015,"national","T262-23",[43,44],"Rodi Kopany - Karungu",null,330.0,"t262",146],
  [2015,"national","T262-24",[44],"Kehancha-Suna - Masara",null,2229.0,"t262",147],
  [2015,"national","T262-28",[7],"Garissa-Dadaab- Liboi (A3)",null,0.0,"t262",148],
  [2015,"national","T262-3",[7],"Modika - Nuno (phase II)",null,594.0,"t262",133],
  [2015,"national","T262-30",[2],"Mwabugu - Mamba (A14)",null,0.0,"t262",149],
  [2015,"national","T262-31",[8,10],"Wajir - Buna - Moyale",null,0.0,"t262",149],
  [2015,"national","T262-32",[13,14],"Ena-Ishiara Chiakariga",null,38.0,"t262",149],
  [2015,"national","T262-33",[16],"Kangundo -Mwala",null,0.0,"t262",150],
  [2015,"national","T262-35",[22],"Ngewa - Kibichoi - Jn D397 (Ichaweri) (RUIRU)",null,0.0,"t262",151],
  [2015,"national","T262-39",[35,36],"Bomet-Litein",null,0.0,"t262",151],
  [2015,"national","T262-40",[37,39],"Mumias – Bungoma",null,0.0,"t262",152],
  [2015,"national","T262-41",[39],"Malakisi – Lwakhakha",null,0.0,"t262",152],
  [2015,"national","T262-42",[43,44],"Rongo - Homa Bay",null,0.0,"t262",152],
  [2015,"national","T262-43",[32],"Lanet-Ndundori",null,155.0,"t262",153],
  [2015,"national","T262-45",[10],"Merille-Marsarbit",null,3629.0,"t262",154],
  [2015,"national","T262-46",[10],"Marsarbit-Turbi",null,4351.0,"t262",154],
  [2015,"national","T262-47",[14,16,20,21],"Kenol-Sagana",null,0.0,"t262",155],
  [2015,"national","T262-48",[10],"Turbi-Moyale",null,4644.0,"t262",155],
  [2015,"national","T262-5",[12,13],"Chiakariga - Meru",null,1176.0,"t262",134],
  [2015,"national","T262-51",[27],"Eldoret Town Bypass",null,0.0,"t262",156],
  [2015,"national","T262-55",[6],"Mwatate – Taveta",null,1825.0,"t262",158],
  [2015,"national","T262-58",[22],"NBI - THIKA Road Lot 3",null,500.0,"t262",159],
  [2015,"national","T262-59",[17,34],"Emali-Oloitoktok",null,958.0,"t262",159],
  [2015,"national","T262-6",[15],"Thua Bridge",null,323.0,"t262",135],
  [2015,"national","T262-7",[18,32],"Oljororok - Ndundori Road",null,485.0,"t262",136],
  [2015,"national","T262-8",[18],"Magumu - Njambini",null,540.0,"t262",136],
  [2015,"national","T262-9",[19,20],"Kutus -Kerugoya - Karatina",null,125.0,"t262",137],
  [2016,"county","CoB-42-accessroadsandbridgesacross35wardsincludessettlementofpendingbills",[42],"Access roads and bridges across 35 wards (includes settlement of pending bills)",null,557.81,"c16",146],
  [2016,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",2077.0,2174.0,"t170",75],
  [2016,"national","110201",[28,30],"Loruk - Barpelo Road",3170.0,4061.0,"t170",74],
  [2016,"national","110301",[7],"Modika - Nuno Road (phase II)",868.0,1041.0,"t170",75],
  [2016,"national","110501",[12,13],"Chiakariga - Meru Road",1845.0,2386.0,"t170",72],
  [2016,"national","110701",[18,32],"Oljororok - Ndundori Road",408.0,758.0,"t170",71],
  [2016,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1014.0,1464.0,"t170",73],
  [2016,"national","111801",[41],"Rangala-Siaya-Bondo Road",1692.0,1692.0,"t170",73],
  [2016,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",538.0,786.0,"t170",73],
  [2016,"national","112401",[44],"Kehancha-Suna -Masara Road",2069.0,3359.0,"t170",71],
  [2016,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",20024.0,21347.0,"t170",71],
  [2016,"national","116801",[17,34],"Emali- Oloitoktok Road",4993.0,4993.0,"t170",72],
  [2016,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",1086.0,3068.0,"t170",72],
  [2016,"national","117101",[10,11],"Isiolo - Merille Road",4.0,9.0,"t170",72],
  [2016,"national","T21-homabaymbitaroad",[43],"Homa Bay-Mbita Road",3328.0,3791.0,"t170",73],
  [2016,"national","T21-kangemagacharageroad",[21],"Kangema - Gacharage Road",1714.0,2876.0,"t170",73],
  [2016,"national","T21-marsarbitturbiroad",[10],"Marsarbit- Turbi Road",11279.0,12616.0,"t170",71],
  [2016,"national","T21-mbitacausewaybridge",[43],"Mbita cause way Bridge",319.0,630.0,"t170",71],
  [2016,"national","T21-mwatatetavetaroad",[6],"Mwatate - Taveta Road",2339.0,5828.0,"t170",73],
  [2016,"national","T21-turbimoyaleroad",[10],"Turbi - Moyale Road",9377.0,12077.0,"t170",71],
  [2017,"county","CoB-10-marsabitroadbitumenupgrade",[10],"Marsabit road bitumen upgrade",null,30.0,"c17",198],
  [2017,"county","CoB-12-mauaroadsupgrade",[12],"Maua roads upgrade",null,47.528551,"c17",205],
  [2017,"county","CoB-14-embukibuguroad",[14],"Embu–Kibugu road",null,301.501195,"c17",77],
  [2017,"county","CoB-14-mbirurinduuriroad",[14],"Mbiruri–Nduuri road",null,37.85359,"c17",77],
  [2017,"county","CoB-15-kituischoolithookweshowgroundairstriproad",[15],"Kitui School–Ithookwe Showground–airstrip road",null,72.164829,"c17",154],
  [2017,"county","CoB-19-gathorongaindayaroad",[19],"Gathorongai–Ndaya road",null,6.070605,"c17",266],
  [2017,"county","CoB-19-mukurinokoineroad",[19],"Mukurino–Koine road",null,6.531931,"c17",266],
  [2017,"county","CoB-3-b8sultanpalaceroad",[3],"B8–Sultan Palace road",null,72.0,"c17",127],
  [2017,"county","CoB-3-bppetrolstationedenrockroad",[3],"BP petrol station–Eden Rock road",null,90.0,"c17",127],
  [2017,"county","CoB-3-malindihighmuyeyenewbusparkbitumenupgrade",[3],"Malindi High–Muyeye–New Bus Park bitumen upgrade",null,130.0,"c17",127],
  [2017,"county","CoB-3-malindingalahgmkisumundogokanuofficepaving",[3],"Malindi Ngala–HGM–Kisumu Ndogo–KANU Office paving",null,101.0,"c17",127],
  [2017,"county","CoB-30-marigattownbitumenroad",[30],"Marigat town bitumen road",null,13.974355,"c17",45],
  [2017,"county","CoB-33-naroktownshiproadrehabilitation",[33],"Narok Township road rehabilitation",null,80.214967,"c17",247],
  [2017,"county","CoB-40-constructionandtarmackingofmajorandaccessroads",[40],"Construction and tarmacking of major and access roads",null,228.636875,"c17",64],
  [2017,"county","CoB-44-kiringibridge",[44],"Kiringi Bridge",null,93.366827,"c17",211],
  [2017,"county","CoB-44-uririoriaroad",[44],"Uriri–Oria road",null,128.0,"c17",211],
  [2017,"county","CoB-47-haccoindustriesaccessroad",[47],"HACCO Industries access road",null,36.185554,"c17",228],
  [2017,"county","CoB-47-majimazuriaccessroads",[47],"Maji Mazuri access roads",null,33.801213,"c17",228],
  [2017,"county","CoB-7-garsweingababaroad",[7],"Garswein–Gababa road",null,56.0,"c17",83],
  [2017,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",113.0,1010.0,"t111",122],
  [2017,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",2174.0,2690.0,"t111",119],
  [2017,"national","110201",[28,30],"Loruk - Barpelo Road",4061.0,4561.0,"t111",118],
  [2017,"national","110301",[7],"Modika - Nuno Road (phase II)",1041.0,1050.0,"t111",120],
  [2017,"national","110501",[12,13],"Chiakariga - Meru Road",2386.0,2794.0,"t111",115],
  [2017,"national","110701",[18,32],"Oljororok - Ndundori Road",758.0,1377.0,"t111",112],
  [2017,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1464.0,1492.0,"t111",116],
  [2017,"national","111801",[41],"Rangala-Siaya-Bondo Road",1692.0,1717.0,"t111",116],
  [2017,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",786.0,1139.0,"t111",117],
  [2017,"national","112401",[44],"Kehancha-Suna -Masara Road",3359.0,4137.0,"t111",113],
  [2017,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",0.0,5281.0,"t111",119],
  [2017,"national","116101",[27],"Eldoret Town Bypass Road",239.0,239.0,"t111",118],
  [2017,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",21347.0,22003.0,"t111",113],
  [2017,"national","116801",[17,34],"Emali- Oloitoktok Road",4993.0,5143.0,"t111",114],
  [2017,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",3068.0,5461.0,"t111",114],
  [2017,"national","117101",[10,11],"Isiolo - Merille Road",9.0,9.0,"t111",114],
  [2018,"county","CoB-10-marsabittownroadupgrading",[10],"Marsabit town road upgrading",null,56.875221,"c18",191],
  [2018,"county","CoB-14-mbirurinduuribitumenupgrade",[14],"Mbiruri–Nduuri bitumen upgrade",null,34.924139,"c18",73],
  [2018,"county","CoB-15-oilibyapetrolstationjubileecollegeroad",[15],"Oilibya petrol station–Jubilee College road",null,29.772926,"c18",147],
  [2018,"county","CoB-22-constructionofgithunguricbdroads",[22],"Construction of Githunguri CBD roads",null,50.0,"c18",116],
  [2018,"county","CoB-3-malinditownshiproadpaving",[3],"Malindi township road paving",null,72.53834,"c18",123],
  [2018,"county","CoB-31-ewasongirobridgeinmukogodowest",[31],"Ewaso Ngiro bridge in Mukogodo West",null,24.76022,"c18",160],
  [2018,"county","CoB-36-countywideroadconstruction",[36],"Countywide road construction",null,160.697104,"c18",48],
  [2018,"county","CoB-44-uririoriaroadupgrading",[44],"Uriri–Oria road upgrading",null,45.13861,"c18",205],
  [2018,"county","CoB-47-constructionofroadsother",[47],"Construction of roads – other",null,438.245841,"c18",223],
  [2018,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",1010.0,2324.0,"t111",122],
  [2018,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",2690.0,3042.0,"t111",119],
  [2018,"national","110201",[28,30],"Loruk - Barpelo Road",4561.0,5061.0,"t111",118],
  [2018,"national","110301",[7],"Modika - Nuno Road (phase II)",1050.0,1120.0,"t111",120],
  [2018,"national","110501",[12,13],"Chiakariga - Meru Road",2794.0,3196.0,"t111",115],
  [2018,"national","110701",[18,32],"Oljororok - Ndundori Road",1377.0,1944.0,"t111",112],
  [2018,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1492.0,1524.0,"t111",116],
  [2018,"national","111801",[41],"Rangala-Siaya-Bondo Road",1717.0,1717.0,"t111",116],
  [2018,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1139.0,1222.0,"t111",117],
  [2018,"national","112401",[44],"Kehancha-Suna -Masara Road",4137.0,5429.0,"t111",113],
  [2018,"national","114001",[33],"Narok - Sekenani Road (C12)",297.0,476.0,"t111",128],
  [2018,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",5281.0,7363.0,"t111",119],
  [2018,"national","116101",[27],"Eldoret Town Bypass Road",239.0,1446.0,"t111",118],
  [2018,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",22003.0,22058.0,"t111",113],
  [2018,"national","116801",[17,34],"Emali- Oloitoktok Road",5143.0,5163.0,"t111",114],
  [2018,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5461.0,4351.0,"t111",114],
  [2018,"national","117101",[10,11],"Isiolo - Merille Road",9.0,158.0,"t111",114],
  [2019,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",1974.0,4266.0,"n21",157],
  [2019,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",2899.0,2946.0,"n21",158],
  [2019,"national","110201",[28,30],"Loruk - Barpelo Road",5540.0,5936.0,"n21",158],
  [2019,"national","110301",[7],"Modika - Nuno Road (phase II)",1147.0,1220.0,"n21",159],
  [2019,"national","110501",[12,13],"Chiakariga - Meru Road",3743.0,4093.0,"n21",153],
  [2019,"national","110701",[18,32],"Oljororok - Ndundori Road",2070.0,2120.0,"n21",152],
  [2019,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1477.0,1521.0,"n21",159],
  [2019,"national","111801",[41],"Rangala-Siaya-Bondo Road",1679.0,1717.0,"n21",153],
  [2019,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1338.0,1347.0,"n21",159],
  [2019,"national","112401",[44],"Kehancha-Suna -Masara Road",5348.0,5583.0,"n21",152],
  [2019,"national","114001",[33],"Narok - Sekenani Road (C12)",739.0,1241.0,"n21",155],
  [2019,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",8510.0,11445.0,"n21",159],
  [2019,"national","116001",[26],"Kitale -Endebes -Suam Road",794.0,1400.0,"n21",154],
  [2019,"national","116101",[27],"Eldoret Town Bypass Road",617.0,1667.0,"n21",160],
  [2019,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",27334.0,27984.0,"n21",153],
  [2019,"national","116801",[17,34],"Emali- Oloitoktok Road",5197.0,5251.0,"n21",160],
  [2019,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",4803.0,5045.0,"n21",153],
  [2019,"national","117401",[30],"Marigat Bridge",0.0,172.0,"n21",160],
  [2019,"national","117501",[15],"Endau Bridge",1.0,41.0,"n21",160],
  [2019,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",990.0,1440.0,"n21",145],
  [2019,"national","125501",[35],"Kericho By-pass",2.0,152.0,"n21",147],
  [2019,"national","125801",[22],"Thika Bypass/Link Roads",150.0,450.0,"n21",147],
  [2019,"national","125901",[47],"Eastlands Roads Phase II",208.0,478.0,"n21",147],
  [2019,"national","133711",[31],"Rumuruti - Sipili -Ndindika",460.0,708.0,"n21",130],
  [2019,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",240.0,240.0,"n21",141],
  [2019,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",277.0,139.0,"n21",141],
  [2019,"national","133929",[11],"Isiolo Town Roads Lot 2",101.0,205.0,"n21",133],
  [2019,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",816.0,1060.0,"n21",130],
  [2019,"national","135401",[2],"Samburu- Kinango",383.0,643.0,"n21",130],
  [2019,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",204.0,357.0,"n21",133],
  [2019,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",2.0,4.0,"n21",162],
  [2019,"national","T21-homabaymbitaroad",[43],"Homa Bay-Mbita Road",3959.0,4008.0,"n21",153],
  [2019,"national","T21-kangemagacharageroad",[21],"Kangema - Gacharage Road",3953.0,4153.0,"n21",153],
  [2019,"national","T21-marsarbitturbiroad",[10],"Marsarbit- Turbi Road",13221.0,13305.0,"n21",152],
  [2019,"national","T21-mbitacausewaybridge",[43],"Mbita cause way Bridge",1037.0,1066.0,"n21",152],
  [2019,"national","T21-mwatatetavetaroad",[6],"Mwatate - Taveta Road",9922.0,10927.0,"n21",153],
  [2019,"national","T21-turbimoyaleroad",[10],"Turbi - Moyale Road",13585.0,13685.0,"n21",152],
  [2020,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",4266.0,9844.0,"n21",157],
  [2020,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",49.0,100.0,"n21",157],
  [2020,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",2946.0,3016.0,"n21",158],
  [2020,"national","110201",[28,30],"Loruk - Barpelo Road",5936.0,6464.0,"n21",158],
  [2020,"national","110301",[7],"Modika - Nuno Road (phase II)",1220.0,1220.0,"n21",159],
  [2020,"national","110501",[12,13],"Chiakariga - Meru Road",4093.0,4869.0,"n21",153],
  [2020,"national","110701",[18,32],"Oljororok - Ndundori Road",2120.0,2536.0,"n21",152],
  [2020,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1521.0,1521.0,"n21",159],
  [2020,"national","111801",[41],"Rangala-Siaya-Bondo Road",1717.0,1754.0,"n21",153],
  [2020,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1347.0,1347.0,"n21",159],
  [2020,"national","112401",[44],"Kehancha-Suna -Masara Road",5583.0,5783.0,"n21",152],
  [2020,"national","114001",[33],"Narok - Sekenani Road (C12)",1241.0,1927.0,"n21",155],
  [2020,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",11445.0,18551.0,"n21",159],
  [2020,"national","116001",[26],"Kitale -Endebes -Suam Road",1400.0,1822.0,"n21",154],
  [2020,"national","116101",[27],"Eldoret Town Bypass Road",1667.0,5804.0,"n21",160],
  [2020,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",27984.0,28469.0,"n21",153],
  [2020,"national","116801",[17,34],"Emali- Oloitoktok Road",5251.0,5275.0,"n21",160],
  [2020,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5045.0,5319.0,"n21",153],
  [2020,"national","117401",[30],"Marigat Bridge",172.0,306.0,"n21",160],
  [2020,"national","117501",[15],"Endau Bridge",41.0,112.0,"n21",160],
  [2020,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",1440.0,2188.0,"n21",145],
  [2020,"national","125501",[35],"Kericho By-pass",152.0,302.0,"n21",147],
  [2020,"national","125801",[22],"Thika Bypass/Link Roads",450.0,750.0,"n21",147],
  [2020,"national","125901",[47],"Eastlands Roads Phase II",478.0,728.0,"n21",147],
  [2020,"national","133711",[31],"Rumuruti - Sipili -Ndindika",708.0,1383.0,"n21",130],
  [2020,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",240.0,240.0,"n21",141],
  [2020,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",139.0,139.0,"n21",141],
  [2020,"national","133929",[11],"Isiolo Town Roads Lot 2",205.0,259.0,"n21",133],
  [2020,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",1060.0,1340.0,"n21",130],
  [2020,"national","135401",[2],"Samburu- Kinango",643.0,1397.0,"n21",130],
  [2020,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",357.0,545.0,"n21",133],
  [2020,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",4.0,7.0,"n21",162],
  [2020,"national","T21-homabaymbitaroad",[43],"Homa Bay-Mbita Road",4008.0,4050.0,"n21",153],
  [2020,"national","T21-kangemagacharageroad",[21],"Kangema - Gacharage Road",4153.0,4298.0,"n21",153],
  [2020,"national","T21-marsarbitturbiroad",[10],"Marsarbit- Turbi Road",13305.0,13332.0,"n21",152],
  [2020,"national","T21-mauatownroads",[12],"Maua Town Roads",374.0,484.0,"n21",150],
  [2020,"national","T21-mbitacausewaybridge",[43],"Mbita cause way Bridge",1066.0,1067.0,"n21",152],
  [2020,"national","T21-mukowetownshiproads",[5],"Mukowe Township Roads",311.0,551.0,"n21",150],
  [2020,"national","T21-mwatatetavetaroad",[6],"Mwatate - Taveta Road",10927.0,11091.0,"n21",153],
  [2020,"national","T21-nakurucbdroads",[32],"Nakuru CBD Roads",943.0,1113.0,"n21",150],
  [2020,"national","T21-turbimoyaleroad",[10],"Turbi - Moyale Road",13685.0,13827.0,"n21",152],
  [2020,"national","T21-wajirbypass",[8],"Wajir Bypass",70.0,115.0,"n21",151],
  [2021,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",100.0,100.0,"n21",157],
  [2021,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3016.0,3016.0,"n21",158],
  [2021,"national","110201",[28,30],"Loruk - Barpelo Road",6464.0,6467.0,"n21",158],
  [2021,"national","110301",[7],"Modika - Nuno Road (phase II)",1220.0,1227.0,"n21",159],
  [2021,"national","110501",[12,13],"Chiakariga - Meru Road",4869.0,4969.0,"n22",128],
  [2021,"national","110701",[18,32],"Oljororok - Ndundori Road",2536.0,2536.0,"n22",126],
  [2021,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1521.0,1521.0,"n21",159],
  [2021,"national","111801",[41],"Rangala-Siaya-Bondo Road",1754.0,1754.0,"n22",128],
  [2021,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1347.0,1347.0,"n21",159],
  [2021,"national","112401",[44],"Kehancha-Suna -Masara Road",5783.0,5791.0,"n22",127],
  [2021,"national","114001",[33],"Narok - Sekenani Road (C12)",1927.0,2027.0,"n22",131],
  [2021,"national","116001",[26],"Kitale -Endebes -Suam Road",1822.0,2134.0,"n22",128],
  [2021,"national","116101",[27],"Eldoret Town Bypass Road",5804.0,6603.0,"n21",160],
  [2021,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",28469.0,28519.0,"n22",127],
  [2021,"national","116801",[17,34],"Emali- Oloitoktok Road",5275.0,5285.0,"n21",160],
  [2021,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5319.0,5324.0,"n22",127],
  [2021,"national","117401",[30],"Marigat Bridge",306.0,323.0,"n21",160],
  [2021,"national","117501",[15],"Endau Bridge",112.0,149.0,"n21",160],
  [2021,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2188.0,2213.0,"n21",145],
  [2021,"national","125501",[35],"Kericho By-pass",302.0,327.0,"n21",147],
  [2021,"national","125801",[22],"Thika Bypass/Link Roads",750.0,1241.0,"n21",147],
  [2021,"national","125901",[47],"Eastlands Roads Phase II",728.0,928.0,"n21",147],
  [2021,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1383.0,1509.0,"n21",130],
  [2021,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",240.0,240.0,"n21",141],
  [2021,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",139.0,277.0,"n21",141],
  [2021,"national","133929",[11],"Isiolo Town Roads Lot 2",259.0,259.0,"n21",133],
  [2021,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",1340.0,1420.0,"n21",130],
  [2021,"national","135401",[2],"Samburu- Kinango",1397.0,1447.0,"n21",130],
  [2021,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",545.0,545.0,"n21",133],
  [2021,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",7.0,37.0,"n21",162],
  [2021,"national","152301",[16,47],"Nairobi Expressway",1001.0,5815.0,"n22",132],
  [2021,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",28.0,1410.0,"n22",133],
  [2021,"national","T21-homabaymbitaroad",[43],"Homa Bay-Mbita Road",4050.0,4050.0,"n21",153],
  [2021,"national","T21-kangemagacharageroad",[21],"Kangema - Gacharage Road",4298.0,4307.0,"n21",153],
  [2021,"national","T21-mauatownroads",[12],"Maua Town Roads",484.0,534.0,"n21",150],
  [2021,"national","T21-mbitacausewaybridge",[43],"Mbita cause way Bridge",1067.0,1067.0,"n21",152],
  [2021,"national","T21-mukowetownshiproads",[5],"Mukowe Township Roads",551.0,576.0,"n21",150],
  [2021,"national","T21-nakurucbdroads",[32],"Nakuru CBD Roads",1113.0,1148.0,"n21",150],
  [2021,"national","T21-othayalevel6hospitalaccessroads",[19],"Othaya Level 6 Hospital Access Roads",50.0,145.0,"n21",151],
  [2021,"national","T21-othayatownroads",[19],"Othaya Town Roads",55.0,145.0,"n21",151],
  [2021,"national","T21-wajirbypass",[8],"Wajir Bypass",115.0,150.0,"n21",151],
  [2022,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",11609.0,11664.0,"n23",143],
  [2022,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",100.0,100.0,"n23",143],
  [2022,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3016.0,3057.0,"n23",143],
  [2022,"national","110201",[28,30],"Loruk - Barpelo Road",6467.0,6487.0,"n23",143],
  [2022,"national","110301",[7],"Modika - Nuno Road (phase II)",1227.0,1227.0,"n23",143],
  [2022,"national","110501",[12,13],"Chiakariga - Meru Road",4969.0,4969.0,"n23",143],
  [2022,"national","110701",[18,32],"Oljororok - Ndundori Road",2536.0,2561.0,"n23",143],
  [2022,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1521.0,1521.0,"n23",144],
  [2022,"national","111801",[41],"Rangala-Siaya-Bondo Road",1754.0,1776.0,"n23",144],
  [2022,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1347.0,1347.0,"n23",144],
  [2022,"national","112401",[44],"Kehancha-Suna -Masara Road",5791.0,5821.0,"n23",144],
  [2022,"national","114001",[33],"Narok - Sekenani Road (C12)",2027.0,2107.0,"n23",144],
  [2022,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",18836.0,18927.0,"n23",144],
  [2022,"national","116001",[26],"Kitale -Endebes -Suam Road",2134.0,3470.0,"n23",145],
  [2022,"national","116101",[27],"Eldoret Town Bypass Road",6603.0,8794.0,"n23",145],
  [2022,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",28519.0,28519.0,"n23",145],
  [2022,"national","116801",[17,34],"Emali- Oloitoktok Road",5285.0,5285.0,"n23",145],
  [2022,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5324.0,5324.0,"n23",145],
  [2022,"national","117101",[10,11],"Isiolo - Merille Road",6318.0,6318.0,"n23",145],
  [2022,"national","117401",[30],"Marigat Bridge",323.0,382.0,"n23",146],
  [2022,"national","117501",[15],"Endau Bridge",149.0,194.0,"n23",146],
  [2022,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2213.0,2218.0,"n23",117],
  [2022,"national","125501",[35],"Kericho By-pass",327.0,337.0,"n23",119],
  [2022,"national","125801",[22],"Thika Bypass/Link Roads",1241.0,1511.0,"n23",119],
  [2022,"national","125901",[47],"Eastlands Roads Phase II",928.0,958.0,"n23",119],
  [2022,"national","126201",[47],"Nairobi Eastern Interchanges (LANDHIES -JOGOO ROAD CORRIDOR)",5.0,30.0,"n23",119],
  [2022,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1509.0,1549.0,"n23",125],
  [2022,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",240.0,240.0,"n23",135],
  [2022,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",277.0,277.0,"n23",135],
  [2022,"national","133929",[11],"Isiolo Town Roads Lot 2",259.0,259.0,"n23",128],
  [2022,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",1420.0,1445.0,"n23",126],
  [2022,"national","135401",[2],"Samburu- Kinango",1447.0,1485.0,"n23",125],
  [2022,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",545.0,580.0,"n23",128],
  [2022,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",37.0,938.0,"n23",150],
  [2022,"national","152301",[16,47],"Nairobi Expressway",5815.0,5930.0,"n23",150],
  [2022,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",1410.0,6469.0,"n23",150],
  [2022,"national","156601",[19,20],"Dualling Thika -Kenol - Marua Lot 2 (Sagana - Marua Section Section)",1982.0,5007.0,"n23",150],
  [2022,"national","159101",[5,7],"Upgrade of Lamu-Ijara-Garissa Road (A10) to All Weather Standard",1796.0,6896.0,"n23",150],
  [2023,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",7200.0,7823.0,"n24",127],
  [2023,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3057.0,3057.0,"n24",127],
  [2023,"national","110201",[28,30],"Loruk - Barpelo Road",6487.0,6488.0,"n24",128],
  [2023,"national","110301",[7],"Modika - Nuno Road (phase II)",1071.0,1071.0,"n24",128],
  [2023,"national","110501",[12,13],"Chiakariga - Meru Road",4969.0,5019.0,"n24",128],
  [2023,"national","110701",[18,32],"Oljororok - Ndundori Road",2346.0,2346.0,"n24",128],
  [2023,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1388.0,1389.0,"n24",128],
  [2023,"national","111801",[41],"Rangala-Siaya-Bondo Road",1652.0,1652.0,"n24",128],
  [2023,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1337.0,1337.0,"n24",128],
  [2023,"national","112401",[44],"Kehancha-Suna -Masara Road",5671.0,5677.0,"n24",128],
  [2023,"national","114001",[33],"Narok - Sekenani Road (C12)",2081.0,2131.0,"n24",129],
  [2023,"national","116001",[26],"Kitale -Endebes -Suam Road",3470.0,4214.0,"n24",130],
  [2023,"national","116101",[27],"Eldoret Town Bypass Road",8794.0,9355.0,"n24",130],
  [2023,"national","116801",[17,34],"Emali- Oloitoktok Road",5111.0,5111.0,"n24",130],
  [2023,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5324.0,5324.0,"n24",130],
  [2023,"national","117101",[10,11],"Isiolo - Merille Road",6318.0,6318.0,"n24",130],
  [2023,"national","117401",[30],"Marigat Bridge",382.0,536.0,"n24",130],
  [2023,"national","117501",[15],"Endau Bridge",194.0,360.0,"n24",130],
  [2023,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2072.0,2079.0,"n24",111],
  [2023,"national","125501",[35],"Kericho By-pass",324.0,347.0,"n24",113],
  [2023,"national","125801",[22],"Thika Bypass/Link Roads",1987.0,2077.0,"n24",113],
  [2023,"national","125901",[47],"Eastlands Roads Phase II",958.0,965.0,"n24",113],
  [2023,"national","126201",[47],"Nairobi Eastern Interchanges (LANDHIES -JOGOO ROAD CORRIDOR)",30.0,40.0,"n24",113],
  [2023,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1422.0,1498.0,"n24",137],
  [2023,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",79.0,139.0,"n24",152],
  [2023,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",387.0,549.0,"n24",152],
  [2023,"national","133929",[11],"Isiolo Town Roads Lot 2",269.0,305.0,"n24",140],
  [2023,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",1444.0,1477.0,"n24",137],
  [2023,"national","135401",[2],"Samburu- Kinango",1374.0,1439.0,"n24",137],
  [2023,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",1095.0,1185.0,"n24",140],
  [2023,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",6080.0,8865.0,"n24",134],
  [2023,"national","156601",[19,20],"Dualling Thika -Kenol - Marua Lot 2 (Sagana - Marua Section Section)",325.0,3085.0,"n24",134],
  [2023,"national","159101",[5,7],"Upgrade of Lamu-Ijara-Garissa Road (A10) to All Weather Standard",6896.0,9798.0,"n24",135],
  [2024,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",15042.0,15715.0,"n25",112],
  [2024,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",2909.0,3263.0,"n25",112],
  [2024,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3057.0,3060.0,"n25",112],
  [2024,"national","110201",[28,30],"Loruk - Barpelo Road",6488.0,6515.0,"n25",112],
  [2024,"national","110301",[7],"Modika - Nuno Road (phase II)",1189.0,1189.0,"n25",112],
  [2024,"national","110501",[12,13],"Chiakariga - Meru Road",5019.0,5148.0,"n25",112],
  [2024,"national","110701",[18,32],"Oljororok - Ndundori Road",2561.0,2561.0,"n25",112],
  [2024,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1521.0,1521.0,"n25",112],
  [2024,"national","111801",[41],"Rangala-Siaya-Bondo Road",1776.0,1776.0,"n25",112],
  [2024,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1347.0,1347.0,"n25",112],
  [2024,"national","112401",[44],"Kehancha-Suna -Masara Road",5791.0,5791.0,"n25",112],
  [2024,"national","114001",[33],"Narok - Sekenani Road (C12)",2132.0,2132.0,"n25",113],
  [2024,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",19049.0,19141.0,"n25",113],
  [2024,"national","116001",[26],"Kitale -Endebes -Suam Road",4214.0,5452.0,"n25",114],
  [2024,"national","116101",[27],"Eldoret Town Bypass Road",9355.0,10117.0,"n25",114],
  [2024,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",28562.0,33974.0,"n25",114],
  [2024,"national","116801",[17,34],"Emali- Oloitoktok Road",5648.0,5648.0,"n25",114],
  [2024,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5324.0,5324.0,"n25",114],
  [2024,"national","117101",[10,11],"Isiolo - Merille Road",6318.0,6550.0,"n25",114],
  [2024,"national","117401",[30],"Marigat Bridge",536.0,536.0,"n25",114],
  [2024,"national","117501",[15],"Endau Bridge",360.0,360.0,"n25",114],
  [2024,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2089.0,2089.0,"n25",142],
  [2024,"national","125501",[35],"Kericho By-pass",347.0,375.0,"n25",143],
  [2024,"national","125801",[22],"Thika Bypass/Link Roads",1628.0,2237.0,"n25",143],
  [2024,"national","125901",[47],"Eastlands Roads Phase II",965.0,985.0,"n25",143],
  [2024,"national","126201",[47],"Nairobi Eastern Interchanges (LANDHIES -JOGOO ROAD CORRIDOR)",40.0,5.0,"n25",143],
  [2024,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1449.0,1531.0,"n25",120],
  [2024,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",170.0,177.0,"n25",136],
  [2024,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",583.0,589.0,"n25",136],
  [2024,"national","133929",[11],"Isiolo Town Roads Lot 2",259.0,326.0,"n25",124],
  [2024,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",45.0,85.0,"n25",121],
  [2024,"national","135401",[2],"Samburu- Kinango",1455.0,1473.0,"n25",121],
  [2024,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",580.0,1222.0,"n25",124],
  [2024,"national","136806",[9],"Elwak - Rhamu",0.0,6.0,"n25",119],
  [2024,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",939.0,949.0,"n25",118],
  [2024,"national","152301",[16,47],"Nairobi Expressway",4350.0,8020.0,"n25",119],
  [2024,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",7932.0,11300.0,"n25",118],
  [2024,"national","156601",[19,20],"Dualling Thika -Kenol - Marua Lot 2 (Sagana - Marua Section Section)",6377.0,7181.0,"n25",118],
  [2024,"national","159101",[5,7],"Upgrade of Lamu-Ijara-Garissa Road (A10) to All Weather Standard",9798.0,10927.0,"n25",119],
  [2025,"county","CoB-1-completionofconstructionofjomvualdinaroadtocabropavingblocksstandardjo",[1],"Completion of construction of Jomvu Aldina Road to Cabro paving blocks standard, Jomvu Ward, Jomvu Sub-County",null,4.97497,"c25",378],
  [2025,"county","CoB-10-upgradingofmoyaletownroadstobitumenstandard",[10],"Upgrading of Moyale Town Roads to Bitumen Standard",null,65.0,"c25",341],
  [2025,"county","CoB-13-upgradingofkambandicheerarugutiroadtobitumenstandard",[13],"Upgrading of Kambandi-Cheera-Ruguti Road to Bitumen Standard",null,30.717612,"c25",513],
  [2025,"county","CoB-13-upgradingofkarandinikithioroniroadstobitumenstandard",[13],"Upgrading of Karandini-Kithioroni Roads to Bitumen Standard",null,95.98174,"c25",513],
  [2025,"county","CoB-13-upgradingofkatharakamukuiroadtobitumenstandarddesignandbuild",[13],"Upgrading of Katharaka-Mukui Road to Bitumen Standard (Design and Build)",null,47.676232,"c25",513],
  [2025,"county","CoB-14-upgradingtobitumenstandardsofgikuurinthagaiyaroad",[14],"Upgrading To Bitumen Standards of GikuuriNthagaiya Road",null,15.13452,"c25",126],
  [2025,"county","CoB-17-kwakavesadriftculvertheavygradingandmurraminganddrainageworksfromngiin",[17],"Kwa Kavesa drift &Culvert, heavy grading and murraming and drainage works from Ngiini- Kalanzoni - Yaitha and rehabilitation and construction of gabions at Kwa Malonga - Mulumini road",null,7.383212,"c25",319],
  [2025,"county","CoB-17-muisyongomeniriverdrift",[17],"Muisyo-Ngomeni river drift",null,8.811658,"c25",319],
  [2025,"county","CoB-17-roadupgradingcabropavingaccessroadsinwotetownshipathousandpalmskwanguk",[17],"Road upgrading - Cabro paving access roads in Wote Township -A thousand palms - kwa nguku - Equity road, Kapeo - Cooperative Bank parking lot, Mumu Super market Ngooni soda depot Kasanga butchery road",null,9.1002,"c25",319],
  [2025,"county","CoB-18-constructionofgachuhabridge",[18],"Construction of Gachuha Bridge",null,14.534568,"c25",451],
  [2025,"county","CoB-25-upgradingofmaralallawcourtsroundabouttheroad",[25],"UPGRADING OF MARALAL LAW COURTS ROUND ABOUT THE ROAD",null,10.736499,"c25",473],
  [2025,"county","CoB-26-proposedconstructionofaboxculvertatnakhosiinkinyoroward",[26],"Proposed construction of a box culvert at Nakhosi in Kinyoro Ward",null,12.3014,"c25",523],
  [2025,"county","CoB-27-constructionofziwamachinecheplelaibeibridgeinziwaward",[27],"Construction of Ziwa Machine - Cheplelaibei Bridge in Ziwa Ward",null,12.0,"c25",545],
  [2025,"county","CoB-29-constructionofncckabiyetroad",[29],"Construction of NCC Kabiyet Road",null,4.755926,"c25",421],
  [2025,"county","CoB-33-upgradingofcountyroadstobitumenstandardsmasaantarejunctionololulungace",[33],"Upgrading of County roads to bitumen standards, Masaantare junction-Ololulunga centre",null,73.538606,"c25",430],
  [2025,"county","CoB-33-upgradingofcountyroadstobitumenstandardsnairagieenkare",[33],"Upgrading of County roads to bitumen standards, Nairagie Enkare",null,76.32046,"c25",430],
  [2025,"county","CoB-33-upgradingofcountyroadstobitumenstandardsnaroktownship",[33],"Upgrading of County roads to bitumen standards · Narok township",null,66.599357,"c25",430],
  [2025,"county","CoB-34-proposedconstructionofkimanaculvert",[34],"Proposed Construction of Kimana Culvert",null,15.250021,"c25",171],
  [2025,"county","CoB-34-proposedentonetmisigiyiroadmurramingculvertandotherworks",[34],"Proposed, Entonet, Misigiyi road, murraming culvert and other Works",null,20.876578,"c25",171],
  [2025,"county","CoB-35-rehabilitationandconstructionofdrainagestructuresandtarmackingofminorr",[35],"Rehabilitation and construction of drainage structures and tarmacking of minor roads at Londiani town",null,6.113079,"c25",191],
  [2025,"county","CoB-38-constructionofmutavejepsesibridge",[38],"Construction of Mutave – Jepsesi Bridge",null,13.158344,"c25",556],
  [2025,"county","CoB-39-upgradingofruralroadsmiskhubragidierroad",[39],"Upgrading of Rural Roads - (Miskhu Bragidier Road)",null,377.196376,"c25",93],
  [2025,"county","CoB-40-upgradingtobitumenstandardsbukirijunctiontahumbaroad",[40],"Upgrading to bitumen standards, Bukiri junction – Tahumba Road",null,329.998274,"c25",104],
  [2025,"county","CoB-44-constructionandcompletionofsareboxculvertaccessroadfloccaled",[44],"Construction and Completion of Sare Box Culvert &Access Road-Flocca Led",null,14.997988,"c25",366],
  [2025,"county","CoB-44-constructioncompletionofkenyaboniboxculvertandaccessroadfflocaled",[44],"Construction & Completion of Kenyaboni Box Culvert and Access Road -FFLoCA Led",null,14.995009,"c25",366],
  [2025,"county","CoB-44-upgradingtobitumenstandardofc727junctionkanyimachjunctionchamgiwaduroa",[44],"Upgrading to Bitumen Standard of C727 Junction-Kanyimach Junction-Chamgi Wadu Road",null,351.179324,"c25",366],
  [2025,"county","CoB-7-proposedupgradingtothebitumenstandardofbullamadinaburburisroad",[7],"Proposed upgrading to the bitumen standard of Bulla Madina-Burburis road",null,9.306017,"c25",137],
  [2025,"county","CoB-9-proposedconstructionoflibehiyaodharoadinmanderaeastsubcounty",[9],"Proposed Construction of Libehiya-Odha Road in Mandera East Sub-County",null,20.0,"c25",331],
  [2025,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",15715.0,17174.0,"n26",140],
  [2025,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",3263.0,6289.0,"n26",140],
  [2025,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3060.0,3060.0,"n26",140],
  [2025,"national","110201",[28,30],"Loruk - Barpelo Road",6515.0,6570.0,"n26",140],
  [2025,"national","110301",[7],"Modika - Nuno Road (phase II)",1189.0,1197.0,"n26",140],
  [2025,"national","110501",[12,13],"Chiakariga - Meru Road",5148.0,5302.0,"n26",140],
  [2025,"national","110701",[18,32],"Oljororok - Ndundori Road",2561.0,2571.0,"n26",140],
  [2025,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1521.0,1571.0,"n26",140],
  [2025,"national","111801",[41],"Rangala-Siaya-Bondo Road",1776.0,1850.0,"n26",140],
  [2025,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1347.0,1349.0,"n26",140],
  [2025,"national","112401",[44],"Kehancha-Suna -Masara Road",5791.0,5797.0,"n26",140],
  [2025,"national","114001",[33],"Narok - Sekenani Road (C12)",2132.0,2207.0,"n26",140],
  [2025,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",19141.0,21752.0,"n26",141],
  [2025,"national","116001",[26],"Kitale -Endebes -Suam Road",5452.0,6936.0,"n26",141],
  [2025,"national","116101",[27],"Eldoret Town Bypass Road",10117.0,10117.0,"n26",141],
  [2025,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",33974.0,34148.0,"n26",141],
  [2025,"national","116801",[17,34],"Emali- Oloitoktok Road",5648.0,5648.0,"n26",141],
  [2025,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5324.0,5838.0,"n26",142],
  [2025,"national","117101",[10,11],"Isiolo - Merille Road",6550.0,6550.0,"n26",142],
  [2025,"national","117401",[30],"Marigat Bridge",536.0,542.0,"n26",142],
  [2025,"national","117501",[15],"Endau Bridge",360.0,402.0,"n26",142],
  [2025,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2079.0,2089.0,"n26",147],
  [2025,"national","125501",[35],"Kericho By-pass",375.0,444.0,"n26",147],
  [2025,"national","125801",[22],"Thika Bypass/Link Roads",2237.0,2237.0,"n26",147],
  [2025,"national","125901",[47],"Eastlands Roads Phase II",985.0,1278.0,"n26",147],
  [2025,"national","126201",[47],"Nairobi Eastern Interchanges (LANDHIES -JOGOO ROAD CORRIDOR)",5.0,5.0,"n26",147],
  [2025,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1531.0,1796.0,"n26",115],
  [2025,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",177.0,1196.0,"n26",131],
  [2025,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",589.0,1076.0,"n26",131],
  [2025,"national","133929",[11],"Isiolo Town Roads Lot 2",326.0,326.0,"n26",120],
  [2025,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",85.0,1709.0,"n26",115],
  [2025,"national","135401",[2],"Samburu- Kinango",1473.0,1598.0,"n26",115],
  [2025,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",1222.0,1241.0,"n26",120],
  [2025,"national","136806",[9],"Elwak - Rhamu",6.0,41.0,"n26",145],
  [2025,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",938.0,1032.0,"n26",145],
  [2025,"national","152301",[16,47],"Nairobi Expressway",8020.0,8377.0,"n26",145],
  [2025,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",11300.0,14435.0,"n26",145],
  [2025,"national","156601",[19,20],"Dualling Thika -Kenol - Marua Lot 2 (Sagana - Marua Section Section)",7181.0,7793.0,"n26",145],
  [2025,"national","159101",[5,7],"Upgrade of Lamu-Ijara-Garissa Road (A10) to All Weather Standard",10927.0,11166.0,"n26",145],
  [2026,"national","102602",[1],"Dualling of Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",17174.0,18573.0,"n26",140],
  [2026,"national","102603",[1,3],"Dualling of Mombasa - Mariakani Road (Lot 2: Kwa Jomvu - Mariakani)",6289.0,7032.0,"n26",140],
  [2026,"national","110101",[6],"Voi - Mwatate -Wundanyi (phase I&II) Road",3060.0,3060.0,"n26",140],
  [2026,"national","110201",[28,30],"Loruk - Barpelo Road",6570.0,6570.0,"n26",140],
  [2026,"national","110301",[7],"Modika - Nuno Road (phase II)",1197.0,1197.0,"n26",140],
  [2026,"national","110501",[12,13],"Chiakariga - Meru Road",5302.0,5408.0,"n26",140],
  [2026,"national","110701",[18,32],"Oljororok - Ndundori Road",2571.0,2571.0,"n26",140],
  [2026,"national","111201",[29],"Chepterit - Baraton University - Kimondi Road",1571.0,1639.0,"n26",140],
  [2026,"national","111801",[41],"Rangala-Siaya-Bondo Road",1850.0,1850.0,"n26",140],
  [2026,"national","112301",[43,44],"Rodi Kopany -Ndhiwa - Karungu Road",1349.0,1349.0,"n26",140],
  [2026,"national","112401",[44],"Kehancha-Suna -Masara Road",5797.0,5797.0,"n26",140],
  [2026,"national","114001",[33],"Narok - Sekenani Road (C12)",2207.0,2226.0,"n26",140],
  [2026,"national","114501",[15,17],"Kibwezi - Mutomo -Kitui Road (B7)",21752.0,23181.0,"n26",141],
  [2026,"national","116001",[26],"Kitale -Endebes -Suam Road",6936.0,7350.0,"n26",141],
  [2026,"national","116101",[27],"Eldoret Town Bypass Road",10117.0,10499.0,"n26",141],
  [2026,"national","116601",[22,47],"Nairobi - Thika Highway Improvement Project Lot 1 & 2",34148.0,34148.0,"n26",141],
  [2026,"national","116801",[17,34],"Emali- Oloitoktok Road",5648.0,5750.0,"n26",141],
  [2026,"national","117001",[1],"Jn. A109 (Changamwe round about) -Moi International Airport Access Road & Port Reitz Road",5838.0,5841.0,"n26",142],
  [2026,"national","117101",[10,11],"Isiolo - Merille Road",6550.0,6550.0,"n26",142],
  [2026,"national","117401",[30],"Marigat Bridge",542.0,559.0,"n26",142],
  [2026,"national","117501",[15],"Endau Bridge",402.0,444.0,"n26",142],
  [2026,"national","122001",[47],"Ngong Road - Kibera - Kungu Karumba - Langata Road (MISSING LINK NO. 12)",2089.0,2089.0,"n26",147],
  [2026,"national","125501",[35],"Kericho By-pass",444.0,444.0,"n26",147],
  [2026,"national","125801",[22],"Thika Bypass/Link Roads",2237.0,2237.0,"n26",147],
  [2026,"national","125901",[47],"Eastlands Roads Phase II",1278.0,1378.0,"n26",147],
  [2026,"national","126201",[47],"Nairobi Eastern Interchanges (LANDHIES -JOGOO ROAD CORRIDOR)",5.0,43.0,"n26",147],
  [2026,"national","133711",[31],"Rumuruti - Sipili -Ndindika",1796.0,2071.0,"n26",115],
  [2026,"national","133818",[17],"Kali- Kikima-Kitundu- Kuthungu-Nduluku/ Kikima Kyambalasi/ Forest-Kikima And Kikima Utangwa Township Roads",1196.0,2391.0,"n26",131],
  [2026,"national","133921",[18],"Captain - Ndemi -Wanjohi-Ndunyu Njeru",1076.0,1793.0,"n26",131],
  [2026,"national","133929",[11],"Isiolo Town Roads Lot 2",326.0,326.0,"n26",120],
  [2026,"national","134123",[12],"Kisima - Kibirichia -Kima - Ruiri",1709.0,1776.0,"n26",115],
  [2026,"national","135401",[2],"Samburu- Kinango",1598.0,1639.0,"n26",115],
  [2026,"national","135411",[15],"Kamuongo – Kandwia – Gai – Kyuso – Tymua",1241.0,1292.0,"n26",120],
  [2026,"national","136806",[9],"Elwak - Rhamu",41.0,1601.0,"n26",145],
  [2026,"national","142401",[1],"Mombasa Gate Bridge (Likoni Bridge)",1032.0,1033.0,"n26",145],
  [2026,"national","152301",[16,47],"Nairobi Expressway",8377.0,8456.0,"n26",145],
  [2026,"national","156501",[14,16,20,21],"Dualling Thika -Kenol - Marua Lot 1 (Kenol-Sagana Section)",14435.0,15051.0,"n26",145],
  [2026,"national","156601",[19,20],"Dualling Thika -Kenol - Marua Lot 2 (Sagana - Marua Section Section)",7793.0,9487.0,"n26",145],
  [2026,"national","159101",[5,7],"Upgrade of Lamu-Ijara-Garissa Road (A10) to All Weather Standard",11166.0,13017.0,"n26",145],
  [2021,"national","n22-p93-2",[34,47],"Ngong Road - Kibera",2188.0,2213.0,"n22",93],
  [2021,"national","n22-p93-9",[47],"Upper Hill Phase II",2069.0,2189.0,"n22",93],
  [2021,"national","n22-p94-21",[45],"Suneka – Kiogoro By",271.0,461.0,"n22",94],
  [2021,"national","n22-p95-28",[47],"Nairobi Roads Rapid",1404.0,1725.0,"n22",95],
  [2021,"national","n22-p95-37",[22],"Thika Bypass/Link",750.0,1241.0,"n22",95],
  [2021,"national","n22-p96-47",[9],"Mandera Town",162.0,224.0,"n22",96],
  [2021,"national","n22-p97-54",[22],"Hunters - Githurai",128.0,298.0,"n22",97],
  [2021,"national","n22-p97-58",[34,47],"Construction Of Valley Road/Ngong Road/ Nyerere Road Interchange And Upper Hill/ Haile Selassie Overpass",135.0,310.0,"n22",97],
  [2021,"national","n22-p97-61",[16,47],"Kamiti Corner - Kasarani - Mwiki - Ruai - Kangundo Roads",60.0,110.0,"n22",97],
  [2021,"national","n22-p98-70",[22],"Thika Town Roads",25.0,95.0,"n22",98],
  [2021,"national","n22-p98-76",[20],"Kirinyaga Town Roads",50.0,150.0,"n22",98],
  [2021,"national","n22-p99-87",[1,3],"Jomvu Kuu - Jitoni - Rabai",511.0,576.0,"n22",99],
  [2021,"national","n22-p99-88",[4],"Hola Township",514.0,531.0,"n22",99],
  [2021,"national","n22-p100-93",[3],"Old Malindi Road",279.0,399.0,"n22",100],
  [2021,"national","n22-p100-95",[47],"A104 - Old Nairobi",718.0,808.0,"n22",100],
  [2021,"national","n22-p100-97",[17],"Watuka - Wote",278.0,318.0,"n22",100],
  [2021,"national","n22-p101-107",[7],"County Road & Link Road -Garissa Ndogo Sankuri",255.0,280.0,"n22",101],
  [2021,"national","n22-p101-110",[42],"Kisumu Township",145.0,186.0,"n22",101],
  [2021,"national","n22-p102-124",[19],"Improvement of roads in Nyeri town",20.0,45.0,"n22",102],
  [2021,"national","n22-p102-125",[42],"Upgrading of Tom- Mboya Road kisumu",50.0,75.0,"n22",102],
  [2021,"national","n22-p104-154",[37,41],"Butere-Sidindi &Butere(Bukolwe)- Musanda-Bungasi- Sigomere-Ugunja Roads",1766.0,1787.0,"n22",104],
  [2021,"national","n22-p104-156",[27],"Soy-Kipsangui- Kabenes & Eldoret - Kiplombe- Soy",1506.0,1592.0,"n22",104],
  [2021,"national","n22-p104-160",[18],"Kirima – Ndinda – Kirima  -- Engineer & Access To North Kinangop Hospital",1418.0,1481.0,"n22",104],
  [2021,"national","n22-p105-162",[26,40],"Jnct D329 (Kaplolo) - Kaplamai - Jnct C50 Kruger Farm Malaba - Angurai - Malakisi & Angurai- Moding- Kakamer",1122.0,1168.0,"n22",105],
  [2021,"national","n22-p105-163",[18,35],"Brooke Bond - Maili - Nne - Kpkelion - Londiani/ Maili Nne - Chepseon",1253.0,1286.0,"n22",105],
  [2021,"national","n22-p105-164",[33,36],"Soimet - Kapletundo- Mogogosiek & Kapletundo - Kapngoken-Kilgoris- Olososayiet  Roads",1165.0,1250.0,"n22",105],
  [2021,"national","n22-p105-165",[39],"Lwakakha - Korosiondet – Tulienge- Sirisia - Namwela – Chwele",1402.0,1438.0,"n22",105],
  [2021,"national","n22-p105-166",[20],"Kutus – Kianyaga – Kiamutugu – Githure Roads (D458)",1026.0,1097.0,"n22",105],
  [2021,"national","n22-p105-167",[12],"Athi-Kimongoro- Nkinja-Ugoti- Katithine, Auki Athii-Gaiti, Kijiji- Thii-Gaiti Roads And Access To Meru University",933.0,994.0,"n22",105],
  [2021,"national","n22-p105-168",[17],"Sultan Hamud Kasikeu-Wautu- Kyambeke- Kikoko(D515)",757.0,868.0,"n22",105],
  [2021,"national","n22-p107-179",[30],"Oinamoi-Kapluk- Barwessa",1165.0,1276.0,"n22",107],
  [2021,"national","n22-p107-181",[33],"Kilgoris - Shartuka-",699.0,802.0,"n22",107],
  [2021,"national","n22-p107-187",[27,28],"Moiben – Chebororwa – Kapcherop – Kachibora",1967.0,2020.0,"n22",107],
  [2021,"national","n22-p108-201",[41],"Kodiaga-Wagai-",499.0,586.0,"n22",108],
  [2021,"national","n22-p109-204",[19],"Access To Karatina",144.0,259.0,"n22",109],
  [2021,"national","n22-p109-208",[2],"Jcn A14(Lungalunga)- Vanga/Jego- Majoreni/Jcn A14(Kanana)- Shimoni Road",1139.0,1313.0,"n22",109],
  [2021,"national","n22-p109-209",[21],"Gakira – Ngonda –",994.0,1447.0,"n22",109],
  [2021,"national","n22-p110-219",[31],"Lamuria-Ngobit- Withare-Jnct B5, Jnct B5 (Solio)-Lamuria And Jnct B5 (Gatemu)Ngobit Girls High School- Kihara Primary School",741.0,809.0,"n22",110],
  [2021,"national","n22-p110-221",[32,33],"Elementaita - Mau Narok",648.0,681.0,"n22",110],
  [2021,"national","n22-p110-222",[24],"Makutano - Kacheliba -Konyao",1149.0,1304.0,"n22",110],
  [2021,"national","n22-p110-223",[21,22],"Sabasaba-Kamahuha- Kaharati/Sabasaba (C71)-Mbogoini- Mugumoini- Githembe- Gathimaini/Githembe -Karuri-Kambi- Maragua/Mugumo Primar",445.0,538.0,"n22",110],
  [2021,"national","n22-p111-224",[20,46],"Kiandieri - Gitumbi - Old Kangaita / Baricho - Njegas - Ngaru - Gakoigo - Ithare – Kabare / Gatuto - Mukinduri Kijauri - Nyansiong",569.0,875.0,"n22",111],
  [2021,"national","n22-p111-225",[27],"Moisbridge - Moiben",1080.0,1281.0,"n22",111],
  [2021,"national","n22-p111-229",[39],"Kapskwony - Kopsiro- Namwela Chwele",1398.0,1464.0,"n22",111],
  [2021,"national","n22-p111-230",[44],"Masara- Sori",386.0,514.0,"n22",111],
  [2021,"national","n22-p111-231",[22],"Gatukuyu - Matara",511.0,653.0,"n22",111],
  [2021,"national","n22-p111-232",[38],"Ekwanda -Luanda - Esirulo - Magada",511.0,549.0,"n22",111],
  [2021,"national","n22-p111-233",[33,34],"Ngong-Suswa",969.0,1573.0,"n22",111],
  [2021,"national","n22-p111-236",[21],"Kenol - Ngoleni -",647.0,704.0,"n22",111],
  [2021,"national","n22-p112-244",[42],"Maseno-Kombewa- Kalandini (D245)& Maseno Town",441.0,557.0,"n22",112],
  [2021,"national","n22-p112-247",[30],"Marigat-Muchongoi-",1844.0,2056.0,"n22",112],
  [2021,"national","n22-p113-250",[8],"Odda -Bute-Danaba",1268.0,1426.0,"n22",113],
  [2021,"national","n22-p113-257",[45],"Metembe– Owalo–",849.0,904.0,"n22",113],
  [2021,"national","n22-p114-262",[14],"Kiritiri - Siakago",141.0,211.0,"n22",114],
  [2021,"national","n22-p114-263",[29],"Lessos-Namanjala",228.0,407.0,"n22",114],
  [2021,"national","n22-p114-265",[30],"Kabartonjo – (Up) Kipsaraman – Kinyach – Arror Kipsaraman – Kinyach Section) Road",684.0,713.0,"n22",114],
  [2021,"national","n22-p114-266",[23],"Todonyang - Lokitaung- Kalokol",1464.0,1610.0,"n22",114],
  [2021,"national","n22-p115-272",[33],"Mulot-Sogoo- Tendwet-Saptet & Sogoo- Ololunga",693.0,745.0,"n22",115],
  [2021,"national","n22-p115-273",[37],"Kakamega-",669.0,703.0,"n22",115],
  [2021,"national","n22-p115-275",[43],"Kadel – Alara – Pala – Kanyadhiang /Centre – Kilusi – Opanga – Ramba Roads",627.0,677.0,"n22",115],
  [2021,"national","n22-p115-278",[17],"Tawa-Nguluni- Itangini",408.0,424.0,"n22",115],
  [2021,"national","n22-p116-281",[13],"Keria-Kathwana",80.0,120.0,"n22",116],
  [2021,"national","n22-p116-285",[19],"Karatina Slaughter",162.0,244.0,"n22",116],
  [2021,"national","n22-p116-287",[13],"Chogoria- Weru- Marima- Kiriani",170.0,262.0,"n22",116],
  [2021,"national","n22-p118-303",[46],"Kemera - Kiendege -",57.0,66.0,"n22",118],
  [2021,"national","n22-p118-311",[45],"Keboko-Nyangusu- Nyamache-Nyacheki Roads",105.0,311.0,"n22",118],
  [2021,"national","n22-p126-363",[32],"Gilgil - Machinery",22.0,291.0,"n22",126],
  [2021,"national","111601",[40],"Enjinja Bumala  Road",2322.0,2342.0,"n22",128],
  [2021,"national","114701",[18,22],"Thika Magumu Road",63.0,304.0,"n22",128],
  [2021,"national","101204",[42],"KTSSP: Construction of Kisumu Boys Mambo Leo Road",2276.0,2326.0,"n22",130],
  [2021,"national","134401",[40],"Malaba",764.0,800.0,"n22",131],
  [2021,"national","119101",[23],"Kalemingorok Lokichar (jn C46/A1) (Lot No. 6)",487.0,507.0,"n22",131],
  [2021,"national","140301",[41],"Ugunja-",1234.0,1335.0,"n22",132],
  [2021,"national","140401",[33],"Mau Narok",756.0,876.0,"n22",132],
  [2021,"national","140501",[22],"Ruiru – Githunguri Uplands (C560)",1235.0,1261.0,"n22",132],
  [2021,"national","140601",[25],"Posta (Naibor) – Kisima Maralal",1349.0,1599.0,"n22",132],
  [2021,"national","120101",[24],"Lomut Bridge",148.0,168.0,"n22",132],
  [2021,"national","142101",[32],"Dundori- Olkalau-Njambini",115.0,145.0,"n22",132],
  [2021,"national","145901",[5],"Lamu Port Access Road",2118.0,2357.0,"n22",132],
  [2021,"national","150201",[28],"Barpello-Tot- Sigor",2.0,72.0,"n22",132],
  [2021,"national","n22-p133-461",[23],"NCTIP- Marich Pass Lodwar",155.0,162.0,"n22",133],
  [2021,"national","n22-p135-485",[10,25],"Maralal North Horr Road (C77) Design",252.0,277.0,"n22",135],
  [2021,"national","n22-p137-506",[47],"Bomas Ongata",3.0,10.0,"n22",137],
  [2021,"national","n22-p137-511",[22],"Ndenderu-Banana- Kanungo",4.0,6.0,"n22",137],
  [2021,"national","n22-p137-512",[20],"Sagana Kutus- Kianjiru",5.0,7.0,"n22",137],
  [2021,"national","n22-p138-531",[18,32],"Naivasha Njabini",5.0,694.0,"n22",138],
  [2021,"national","n22-p138-532",[16],"Kangundo-Mwala",5.0,7.0,"n22",138],
  [2021,"national","n22-p138-533",[26,27,28],"Moiben Kapcherop Kitale",16.0,23.0,"n22",138],
  [2021,"national","n22-p139-536",[19,21,22,47],"Kenol Marua-Nyeri (A2/B21) Design Dualling Muthaiga Kiambu-Ndumberi (B32/C558) Design",58.0,94.0,"n22",139],
  [2021,"national","n22-p139-539",[8,10],"Wajir Buna Moyale",9.0,195.0,"n22",139],
  [2021,"national","n22-p140-556",[32,33],"Mai Mahiu Narok Road",986.0,996.0,"n22",140],
  [2021,"national","n22-p140-560",[1,3],"Mombasa Mtwapa Kilifi",65.0,149.0,"n22",140],
  [2021,"national","n22-p140-561",[32,33],"Suswa Mai Mahiu (B7)",119.0,129.0,"n22",140],
  [2021,"national","n22-p140-563",[18,21],"Njabini-Kinyona",50.0,598.0,"n22",140],
  [2021,"national","n22-p140-567",[18],"Steel Bridges phase II(Tmall Flyover &",980.0,1079.0,"n22",140],
  [2022,"national","122101",[47],"Access to Ruai Police Station",114.0,126.0,"n23",117],
  [2022,"national","122501",[47],"Upper Hill Phase II",2189.0,2219.0,"n23",117],
  [2022,"national","123301",[47],"Outering Roads (88% ADB, 12% GOK)",17110.0,17190.0,"n23",117],
  [2022,"national","124401",[45,46],"Suneka – Kiogoro By pass, Kiogoro – Kegati By Pass, Nyakoe – Kegati By Pass, Suneka –  Nyakoe  By  Pass  And  Major Link Roads Wit",461.0,536.0,"n23",118],
  [2022,"national","124801",[22,47],"Dualling of Nairobi Eastern Bypass",76.0,5076.0,"n23",118],
  [2022,"national","124901",[32,34,47],"Ngong Road -Naivasha Road - A104 (DUALLING)",10.0,35.0,"n23",118],
  [2022,"national","125001",[47],"Nairobi Roads Rapid Decongestion Programme Phase II",1725.0,1745.0,"n23",118],
  [2022,"national","125101",[34,47],"Dualling Of Ngong Road Phase II (ADAMS ARCADE - NGONG    TOWN-            KISERIAN, KAREN- BOMAS)",1265.0,1425.0,"n23",118],
  [2022,"national","125701",[47],"Rehabilitation/ Dualling of Argwings Kodhek Road",6.0,31.0,"n23",119],
  [2022,"national","126101",[47],"Nairobi Viaduct Project (HAILESELLASSIE - ENTERPRISE ROAD)",3.0,28.0,"n23",119],
  [2022,"national","152857",[9],"Mandera Town Roads- Phase 1",224.0,374.0,"n23",119],
  [2022,"national","152858",[10],"Marsabit Town Roads Phase I",58.0,258.0,"n23",119],
  [2022,"national","139401",[22],"Construction Of Kahawa Sukari Estate Access Roads",340.0,360.0,"n23",119],
  [2022,"national","139501",[16,22],"Kangundo Road - Greater Eastern Bypass Link Road -Phase I",975.0,1014.0,"n23",119],
  [2022,"national","143801",[34,47],"Construction Of Valley Road/Ngong Road/ Nyerere Road Interchange    And    Upper    Hill/ Haile Selassie Overpass",310.0,360.0,"n23",120],
  [2022,"national","144001",[45],"Kisii By-Pass Phase II",5.0,120.0,"n23",120],
  [2022,"national","144101",[34],"Kajiado Access Roads",32.0,98.0,"n23",120],
  [2022,"national","144301",[16,47],"Kamiti Corner - Kasarani - Mwiki - Ruai - Kangundo Roads",110.0,150.0,"n23",120],
  [2022,"national","144501",[33],"Narok Town Roads",40.0,190.0,"n23",120],
  [2022,"national","147101",[34,47],"Ngong Road Phase II (JICA)",2695.0,2730.0,"n23",120],
  [2022,"national","147201",[22],"Githurai Kimbo Phase III",358.0,408.0,"n23",120],
  [2022,"national","151601",[43],"Homabay Town Roads Phase 1",50.0,110.0,"n23",120],
  [2022,"national","147801",[14],"Access to Embu University",32.0,62.0,"n23",120],
  [2022,"national","153301",[12],"Construction of Meru Link Roads",96.0,176.0,"n23",120],
  [2022,"national","150701",[22],"Thika Town Roads",95.0,160.0,"n23",120],
  [2022,"national","151701",[16],"Mlolongo-Athi River Joska",98.0,593.0,"n23",121],
  [2022,"national","152601",[20],"Kirinyaga Town Roads",150.0,300.0,"n23",121],
  [2022,"national","159301",[8],"Construction of Tarbaj Town Roads",20.0,85.0,"n23",121],
  [2022,"national","159801",[11],"Isiolo Town Roads",75.0,85.0,"n23",121],
  [2022,"national","133855",[36],"Bomet Town-Kapsimotwa",131.0,141.0,"n23",122],
  [2022,"national","133897",[24],"Posta, Lotodo & Kacheliba Roads; Cereals- Chewoyet-Bendera Road",178.0,181.0,"n23",122],
  [2022,"national","133854",[36],"Kapkwen-Kapsimotwa- Silibwet",337.0,433.0,"n23",122],
  [2022,"national","135461",[3],"Old Malindi Road",399.0,506.0,"n23",122],
  [2022,"national","126339",[27,47],"A104 - Old Nairobi RD, Elgon View- Eldoret Poly, Rivatex Kipkaren - A104 (Southern Ring Road), Kenya",808.0,888.0,"n23",122],
  [2022,"national","126321",[17],"Watuka - Wote",318.0,347.0,"n23",122],
  [2022,"national","133813",[1,16],"Upgrading To Bitumen Standards & Maintenance Of Machakos-Mombasa           Road- Lukenya (K4) Roads",453.0,533.0,"n23",122],
  [2022,"national","126386",[12],"Maua Town Roads",534.0,664.0,"n23",122],
  [2022,"national","133852",[32],"Nakuru CBD Roads",1148.0,1228.0,"n23",122],
  [2022,"national","120901",[7],"Garissa Township Roads",15.0,110.0,"n23",123],
  [2022,"national","152828",[24],"Kapenguria Township Roads",25.0,225.0,"n23",123],
  [2022,"national","135465",[2],"Kwale & Ukunda Towship Roads",5.0,120.0,"n23",123],
  [2022,"national","135467",[7],"Sankuri- Bulla - Madina Road - Garissa",35.0,65.0,"n23",123],
  [2022,"national","143178",[19],"Othaya Town Roads",145.0,280.0,"n23",123],
  [2022,"national","143180",[19],"Othaya Level 6 Hospital Access Roads",145.0,275.0,"n23",123],
  [2022,"national","146220",[32],"Nakuru Chiefs - Ndarugu",25.0,35.0,"n23",123],
  [2022,"national","135902",[19],"Improvement of roads in Nyeri town",45.0,85.0,"n23",123],
  [2022,"national","135907",[42],"Upgrading of Tom-Mboya Road kisumu",75.0,115.0,"n23",123],
  [2022,"national","164903",[47],"Access to Ruai Housing Project",38.0,40.0,"n23",124],
  [2022,"national","164904",[47],"Access to Mariguini Housing Project",34.0,42.0,"n23",124],
  [2022,"national","164906",[47],"Access to Kibera Housing Project",14.0,25.0,"n23",124],
  [2022,"national","135421",[21],"Gati-Iguru – Ithanga – Mithini – Kirimiri – Gakungu / Gakungu – Makuyu – Kamahuha – Mbombo Roads",2642.0,2705.0,"n23",125],
  [2022,"national","134105",[24,28],"Kamatira - Cheptongei",2505.0,2540.0,"n23",125],
  [2022,"national","109501",[32,36],"Mauche – Bombo – Olenguruone – Kiptagich – Silibwet",2825.0,2862.0,"n23",125],
  [2022,"national","133828",[14],"Embu Hsp - Kathangariri - Kiajokoma - Runyenjes - Mugui - Mbui Njeru - Kanja - Sikago",2453.0,2492.0,"n23",125],
  [2022,"national","109201",[22],"Ruaka-Banana-Limuru (D407) - Ngecha (E423)&Thogoto-Gikambura- Mutarakwa (Phase 111)-(D411)",2670.0,2699.0,"n23",125],
  [2022,"national","135431",[34],"Imaroro-Mashru-Isara",2966.0,2984.0,"n23",125],
  [2022,"national","133858",[37,41],"Butere-Sidindi &Butere(Bukolwe)-Musanda- Bungasi-Sigomere-Ugunja Roads",1787.0,1830.0,"n23",125],
  [2022,"national","135426",[27],"Soy-Kipsangui- Kabenes & Eldoret - Kiplombe- Soy",1592.0,1630.0,"n23",125],
  [2022,"national","146209",[26,28],"Bugar - Chebiemit / Jnct D329 (Kaplolo) - Kaplamai - Jnct C50 Kruger Farm",716.0,756.0,"n23",126],
  [2022,"national","133717",[40],"Malaba - Angurai - Malakisi & Angurai- Moding- Kakamer",1168.0,1178.0,"n23",126],
  [2022,"national","134108",[18,35],"Brooke Bond - Maili - Nne - Kpkelion - Londiani/ Maili Nne - Chepseon",1286.0,1324.0,"n23",126],
  [2022,"national","133715",[39],"Lwakakha - Korosiondet – Tulienge- Sirisia -Namwela – Chwele",1438.0,1467.0,"n23",126],
  [2022,"national","135418",[20],"Kutus – Kianyaga – Kiamutugu – Githure Roads (D458)",1097.0,1145.0,"n23",126],
  [2022,"national","133826",[19],"Karima A2 - Kianjege - Mukangu - Ndimaini - Karatina & Kiburu - Kabonge",1002.0,1004.0,"n23",126],
  [2022,"national","133899",[27,28],"Moiben – Chebororwa – Kapcherop – Kachibora",2020.0,2059.0,"n23",128],
  [2022,"national","133844",[27],"Naiberi – Moiben & Jctn Marulla – Koitoror Loop Road.",1347.0,1387.0,"n23",128],
  [2022,"national","133825",[19],"Access To Karatina University",259.0,281.0,"n23",129],
  [2022,"national","133930",[2],"Jcn A14(Lungalunga)- Vanga/Jego-Majoreni/Jcn A14(Kanana)- Shimoni Road",1313.0,1352.0,"n23",129],
  [2022,"national","133830",[21,22],"Mugeka- Thuita- Kiria Ini, Kagumoini- Karugia & Mataara- Gacharage Road",925.0,968.0,"n23",129],
  [2022,"national","133933",[31],"Karai - Nairutia - Muringa - Kiawara - Narumoru Babito Lamuria-Ngobit-Withare-Jnct B5,",1639.0,1685.0,"n23",129],
  [2022,"national","n23-p129-177",[31],"Jnct B5 (Solio)-Lamuria And Jnct B5   (Gatemu)Ngobit   Girls   High School-Kihara Primary School",809.0,834.0,"n23",129],
  [2022,"national","n23-p130-179",[21,22,24],"Konyao Sabasaba-Kamahuha- Kaharati/Sabasaba (C71)- Mbogoini-Mugumoini-Githembe- Gathimaini/Githembe-Karuri- Kambi-Maragua/Mugumo P",538.0,583.0,"n23",130],
  [2022,"national","135480",[20],"Kerugoya(Rutue) - Kiandieri - Gitumbi - Old Kangaita / Baricho - Njegas - Ngaru     -  Gakoigo      -  Ithare   – Kabare / Gatuto ",1892.0,1923.0,"n23",130],
  [2022,"national","133913",[46],"Kijauri - Nyansiongo- Raitigo-Metamaywa",875.0,905.0,"n23",130],
  [2022,"national","135433",[26,27,32],"Moisbridge - Moiben River - Kaplamai - Sibanga - Maili Saba - Bwayi - Maili Kumi Na Moja (D330)",1281.0,1331.0,"n23",130],
  [2022,"national","133716",[39],"Kapskwony -Kopsiro- Namwela Chwele",1464.0,1499.0,"n23",130],
  [2022,"national","133713",[44],"Masara- Sori",514.0,534.0,"n23",130],
  [2022,"national","133712",[22],"Gatukuyu - Matara",653.0,663.0,"n23",130],
  [2022,"national","134122",[38],"Ekwanda -Luanda - Esirulo - Magada",549.0,575.0,"n23",130],
  [2022,"national","133946",[33,34],"Ngong-Suswa",1573.0,1608.0,"n23",130],
  [2022,"national","135407",[11],"Isiolo -Kiutine- Kina - Garbatula",1017.0,1028.0,"n23",130],
  [2022,"national","133815",[21],"Kenol - Ngoleni - Kaani / Mutituni - Kaseve",704.0,729.0,"n23",130],
  [2022,"national","133925",[22],"Gatundu-Mukinye- Juja/Gatundu-Gitati Ini Karinga/Gatundu-                 Ituru- Kagumoini-Karinga Roads",1959.0,1972.0,"n23",130],
  [2022,"national","134112",[42],"Maseno-Kombewa- Kalandini (D245)& Maseno Town",557.0,600.0,"n23",131],
  [2022,"national","135429",[30,31],"Marigat-Muchongoi- Karandi, Ol Ngarua-Muhotetu- Jnct    C77    &    Muhotetu-Sipili Roads",2056.0,2094.0,"n23",131],
  [2022,"national","135404",[8],"Odda -Bute-Danaba",1426.0,1461.0,"n23",131],
  [2022,"national","133829",[14],"Kiritiri - Siakago",211.0,236.0,"n23",132],
  [2022,"national","133910",[29],"Lessos-Namanjala",407.0,490.0,"n23",132],
  [2022,"national","133847",[30],"Kabartonjo – (Up) Kipsaraman – Kinyach – Arror",713.0,745.0,"n23",132],
  [2022,"national","135427",[23],"Todonyang - Lokitaung- Kalokol",1610.0,1632.0,"n23",132],
  [2022,"national","133879",[44],"Riosiri-Moi University(Rongo Campus), Ogwedhi-God Jope Centre",202.0,245.0,"n23",132],
  [2022,"national","135419",[20],"Mutithi – Kagio / Baricho-Getuya-Kagumo / Kagumo – Kiamaina – Gathuthuma – Gatwe / Kimicha – Canal / Ndaba – Kangai / Kandongu    ",584.0,635.0,"n23",132],
  [2022,"national","152442",[22],"E495 Ndaragu (A2)- Mangu (C66) Bob Harris Road",73.0,113.0,"n23",132],
  [2022,"national","133841",[27,29],"Danger - Chemswa - Cheptiret - Kesses - Lessos - Jn C36 - Cheptiret - Moi University & Himak - Nandi Hills Road",1123.0,1138.0,"n23",132],
  [2022,"national","133943",[33],"Mulot-Sogoo-Tendwet- Saptet & Sogoo- Ololunga",745.0,781.0,"n23",132],
  [2022,"national","135451",[17],"Tawa-Nguluni-Itangini",424.0,641.0,"n23",133],
  [2022,"national","135439",[13],"Keria-Kathwana",120.0,208.0,"n23",133],
  [2022,"national","133962",[19],"Karatina Slaughter House- Ragati-Unjiru-Ihwagi-Gaikuyu- Gitunduti-Kabiru-Ini",244.0,282.0,"n23",133],
  [2022,"national","146273",[19,20],"Hohwe Dam- Karogoto,Gatiki-Ndimaini/River Sagana-JnE560 Gathagara (Mukurweini),            Karundudu- D4340-Mungetho Roads",194.0,219.0,"n23",134],
  [2022,"national","133959",[18,21,22],"U-G29664 Kamunyu A/ U-G29671 Kamunyu B/U- G29572 Gathiaka - Gathuya/ Marigi Gategi/ Cununuki - Gacharage/ Gitwe Kiganjo/ Kahata   ",497.0,559.0,"n23",134],
  [2022,"national","133889",[45,46],"Kemera - Kiendege - Eberege - Gachuba -Keumbu",66.0,101.0,"n23",134],
  [2022,"national","146249",[38],"Gisambai- Shamakoko Road",85.0,105.0,"n23",134],
  [2022,"national","133950",[45],"Omoringamu - Kenyenya - Motonto / Parainye - Mesesi- Tabaka / Bonyancha - Nyabisiongororo     /          Iyabe- Sengera    -Nyansa",303.0,373.0,"n23",135],
  [2022,"national","146202",[36],"Kyangong- Chebunyo- Longisa Road",206.0,238.0,"n23",135],
  [2022,"national","135499",[33],"Kilgoris- Logorian",107.0,148.0,"n23",135],
  [2022,"national","146247",[32],"Kiambiriria - Kuresoi - Chepsir",90.0,115.0,"n23",138],
  [2022,"national","100301",[7,11],"Nuno - Modogashe Road",6094.0,6607.0,"n23",139],
  [2022,"national","140201",[1,2],"MPARD Package 3 - Mteza – Kibundani Section",1471.0,3166.0,"n23",140],
  [2022,"national","101204",[42],"KTSSP: Construction of Kisumu Boys - Mamboleo Road",2326.0,2825.0,"n23",140],
  [2022,"national","101205",[37,39],"KTSSP: Rehabilitation Kakamega - Webuye Road",5447.0,5729.0,"n23",140],
  [2022,"national","101206",[26,39],"KTSSP: Rehabilitation Webuye - Kitale Road",5818.0,5836.0,"n23",140],
  [2022,"national","101207",[16],"KTSSP: Dualling Athi River - Machakos Turnoff Road",5971.0,7136.0,"n23",140],
  [2022,"national","101306",[22,47],"NUTRIP: James Gichuru junction – Rironi (Uhuru Highway) (26 km)",19164.0,20717.0,"n23",141],
  [2022,"national","101307",[22,42],"NUTRIP: Kisumu Northern Bypass Road (9km)",344.0,354.0,"n23",141],
  [2022,"national","101406",[23],"SS-EARTTDFP: Upgrading of Kalobeiyei River – Nadapal (88 km) road section",4234.0,6727.0,"n23",141],
  [2022,"national","101407",[23],"SS-EARTTDFP: Upgrading of Lokitaung Junction to Kalobeiyei River (80 km) road section",5339.0,9553.0,"n23",141],
  [2022,"national","101409",[23],"SS-EARTTDFP: Replacement of Kainuk Bridge",1187.0,1454.0,"n23",141],
  [2022,"national","101701",[10],"Merille- Marsarbit Road",14442.0,14765.0,"n23",142],
  [2022,"national","101003",[16,47],"NCTIP: Rehabiliation of Machakos Turnoff - JKIA Road",8313.0,8442.0,"n23",142],
  [2022,"national","101005",[32,35],"NCTIP: Rehabiliation of Mau Summit - Kericho Road (B1)",8100.0,8182.0,"n23",142],
  [2022,"national","101006",[35,42],"NCTIP: Rehabiliation of Kericho - Nyamasaria Road",10367.0,10491.0,"n23",142],
  [2022,"national","111101",[31],"Rumuruti - Mararal Road (phase I)",3769.0,3790.0,"n23",143],
  [2022,"national","112501",[46],"Chebilat - Ikonge - Chabera Road",3137.0,3316.0,"n23",144],
  [2022,"national","114301",[10,25],"Maralal - North Horr Road (C77) - Design",277.0,299.0,"n23",144],
  [2022,"national","114401",[10],"North Horr - Marsabit Road (C82) - Design",171.0,189.0,"n23",144],
  [2022,"national","118101",[22,32,47],"Dualling of Nairobi (Rironi) - Nakuru Road (PPP)",100.0,980.0,"n23",146],
  [2022,"national","118201",[32],"Dualling of Nakuru - Mau Summit Road (PPP)",1451.0,1551.0,"n23",146],
  [2022,"national","120101",[24],"Lomut Bridge",168.0,218.0,"n23",146],
  [2022,"national","134401",[40],"Malaba - Busia",800.0,804.0,"n23",146],
  [2022,"national","134501",[28],"Nyaru - Iten",934.0,1753.0,"n23",146],
  [2022,"national","140301",[41],"Ugunja-Ukwala-Ruambwa (C92)",1335.0,1429.0,"n23",147],
  [2022,"national","140401",[33],"Mau Narok - Kisiriri (B18)",876.0,1006.0,"n23",147],
  [2022,"national","140501",[22],"Ruiru – Githunguri Uplands (C560)",1261.0,1804.0,"n23",147],
  [2022,"national","140601",[25],"Posta (Naibor) – Kisima Maralal",1599.0,2788.0,"n23",147],
  [2022,"national","140801",[40],"Enjinja - Bumala Road",2342.0,2397.0,"n23",147],
  [2022,"national","142301",[22,47],"EXIM: Nairobi Western Bypass",5070.0,12901.0,"n23",147],
  [2022,"national","142501",[12],"Dualling Meru Town Roads - (B66/A9)",49.0,176.0,"n23",147],
  [2022,"national","149802",[3],"Lot 2 :Mtwapa-Kilifi",149.0,1204.0,"n23",148],
  [2022,"national","150001",[32,33],"Suswa Mai Mahiu (B7- Design",129.0,149.0,"n23",148],
  [2022,"national","156701",[22],"Construction of Mau Road Lot 1A",838.0,2028.0,"n23",148],
  [2022,"national","156801",[22],"Construction of Mau Road Lot 1B",1002.0,1991.0,"n23",148],
  [2022,"national","156901",[18,21],"Construction of Mau Road Lot 2",1092.0,2406.0,"n23",148],
  [2022,"national","157001",[19],"Construction of Mau Road Lot 3",753.0,1820.0,"n23",148],
  [2022,"national","152001",[18,21],"Njabini-Kinyona",598.0,1473.0,"n23",148],
  [2022,"national","141001",[18,32],"Naivasha - Njabini",694.0,1880.0,"n23",148],
  [2022,"national","114701",[18,22],"Rehabilitation & Improvement of Thika - Magumu Road",304.0,1029.0,"n23",148],
  [2022,"national","150201",[28],"Construction of Barpello - Tot - Sigor Marich Pass Road Project Lot 1: Moru Barpello - Tot Junction    (KM    178+115        -   K",72.0,472.0,"n23",148],
  [2022,"national","153601",[10],"North Horr -Jn Darathe Ap Camp (RD A4) - Design",1.0,11.0,"n23",149],
  [2022,"national","154401",[47],"Steel Bridges phase II(Tmall Flyover &Bridges on Msa&Langata",1079.0,2589.0,"n23",149],
  [2022,"national","154601",[1],"Construction of Makupa Bridge and Approaches",451.0,2710.0,"n23",149],
  [2022,"national","163801",[35,42],"Construction of Mamboleo Miwani - Chemelil - Muhoroni ( Kipsitet) Road Lot 1: Mamboleo Junction (A1) - Miwani",180.0,768.0,"n23",149],
  [2022,"national","152901",[10],"Marsabit - Shegel (B7)",244.0,894.0,"n23",150],
  [2022,"national","157101",[1],"Floating Bridge Across Likoni Channel /Liwatoni Foot Bridge",1796.0,6896.0,"n23",150],
  [2024,"national","n25-p112-0",[1,3],"Mombasa - Mariakani Road (Lot 1: Msa - Kwa Jomvu)",15042.0,15715.0,"n25",112],
  [2024,"national","115401",[42,44,45],"Isebania - Mukuyu - Kisii - Ahero Road (A1) Lot 1 & 2",9708.0,9823.0,"n25",113],
  [2024,"national","115402",[42,45],"Lot 2 :Kisii- Ahero Section",11992.0,16310.0,"n25",113],
  [2024,"national","n25-p114-27",[24],"Endebes - Suam Road",4214.0,5452.0,"n25",114],
  [2024,"national","116401",[16,34],"Athi River - Namanga Road including Namanga One Stop Border Post",8170.0,9380.0,"n25",114],
  [2024,"national","n25-p115-40",[1],"Magongo - Kwa Jomvu  (A109L) Road dualling",3166.0,3675.0,"n25",115],
  [2024,"national","120101",[24],"Lomut Bridge",407.0,415.0,"n25",115],
  [2024,"national","134501",[28],"Nyaru - Iten",1882.0,2075.0,"n25",115],
  [2024,"national","159604",[8],"HOAGDP:Wajir- Tarbaj",23.0,915.0,"n25",115],
  [2024,"national","140401",[33],"Mau Narok - Kisiriri (B18)",1059.0,1091.0,"n25",115],
  [2024,"national","141901",[24,26],"Kitale - Morpus (KFW)",27.0,1699.0,"n25",116],
  [2024,"national","142301",[22,47],"EXIM: Nairobi Western Bypass",17756.0,17810.0,"n25",116],
  [2024,"national","145901",[5],"Lamu Port Access Road",2760.0,2801.0,"n25",116],
  [2024,"national","149801",[1,3],"Lot 1 :Mombasa-Mtwapa",1575.0,1803.0,"n25",116],
  [2024,"national","n25-p116-63",[3],":Mtwapa-Kilifi",1848.0,5764.0,"n25",116],
  [2024,"national","156701",[22],"Construction of Mau Mau Road Lot 1A",2431.0,2659.0,"n25",116],
  [2024,"national","n25-p116-72",[18,21],"of Mau Mau Road Lot 2",2952.0,3018.0,"n25",116],
  [2024,"national","141001",[18,32],"Naivasha - Njabini",2114.0,2189.0,"n25",117],
  [2024,"national","114701",[18,22],"Rehabilitation & Improvement of Thika - Magumu Road",1166.0,1741.0,"n25",117],
  [2024,"national","150201",[28],"Construction of Barpello - Tot - Sigor Marich Pass Road Project Lot 1: Moru Barpello - Tot Junction (KM 178+115 - KM 218+375)",968.0,1046.0,"n25",117],
  [2024,"national","n25-p118-81",[1],"of Makupa Bridge and Approaches",4062.0,4131.0,"n25",118],
  [2024,"national","153248",[17],"Emergency Restoration of Kambu Bridge",146.0,281.0,"n25",118],
  [2024,"national","153008",[8,10],"Wajir - Moyale (A14) Road",9.0,26.0,"n25",118],
  [2024,"national","163801",[35,42],"Construction of Mamboleo - Miwani - Chemelil - Muhoroni ( Kipsitet) Road Lot 1: Mamboleo Junction (A1) - Miwani",1481.0,1629.0,"n25",118],
  [2024,"national","n25-p118-90",[20],"Marua Lot 2 (Sagana - Marua Section Section)",6377.0,7181.0,"n25",118],
  [2024,"national","135421",[21],"Gati-Iguru – Ithanga – Mithini – Kirimiri – Gakungu . Gakungu – Makuyu – Kamahuha – Mbombo Roads",2540.0,2554.0,"n25",120],
  [2024,"national","134105",[24,28],"Kamatira - Cheptongei",2440.0,2528.0,"n25",120],
  [2024,"national","109501",[32,36],"Mauche – Bombo – Olenguruone – Kiptagich – Silibwet",2862.0,3143.0,"n25",120],
  [2024,"national","133828",[14],"Embu Hsp - Kathangariri - Kiajokoma - Runyenjes - Mugui - Mbui Njeru - Kanja - Sikago",2492.0,2598.0,"n25",120],
  [2024,"national","109201",[22],"Ruaka- Banana-Limuru (D407) - Ngecha (E423)&Thogoto- Gikambura- Mutarakwa (Phase 111)-(D411)",2670.0,2824.0,"n25",120],
  [2024,"national","135431",[34],"Imaroro- Mashru-Isara",2984.0,3020.0,"n25",120],
  [2024,"national","133858",[37,41],"Butere- Sidindi &Butere(Bukolwe)- Musanda-Bungasi- Sigomere-Ugunja Roads",1830.0,1978.0,"n25",120],
  [2024,"national","n25-p121-114",[27],"Kipsangui- Kabenes & Eldoret - Kiplombe- Soy",1630.0,1726.0,"n25",121],
  [2024,"national","n25-p121-121",[18],"Engineer & Access To North Kinangop Hospital",1310.0,1377.0,"n25",121],
  [2024,"national","146209",[26,28],"Bugar - Chebiemit . Jnct D329 (Kaplolo) - Kaplamai - Jnct C50 Kruger Farm",656.0,686.0,"n25",121],
  [2024,"national","133717",[40],"Malaba - Angurai - Malakisi & Angurai- Moding- Kakamer",1178.0,1205.0,"n25",121],
  [2024,"national","n25-p121-127",[18,35],"Kpkelion - Londiani. Maili Nne - Chepseon",1324.0,1398.0,"n25",121],
  [2024,"national","133915",[33,36],"Soimet - Kapletundo- Mogogosiek & Kapletundo - Kapngoken-Kilgoris- Olososayiet  Roads",1373.0,1402.0,"n25",121],
  [2024,"national","n25-p122-129",[39],"Korosiondet – Tulienge- Sirisia - Namwela – Chwele",1367.0,1395.0,"n25",122],
  [2024,"national","135418",[20],"Kutus – Kianyaga – Kiamutugu – Githure Roads (D458)",315.0,333.0,"n25",122],
  [2024,"national","133703",[12],"Athi- Kimongoro-Nkinja- Ugoti-Katithine, Auki Athii-Gaiti, Kijiji-Thii-Gaiti Roads And Access To Meru University",1028.0,1203.0,"n25",122],
  [2024,"national","133817",[17],"Sultan Hamud Kasikeu- Wautu-Kyambeke- Kikoko(D515)",893.0,900.0,"n25",122],
  [2024,"national","133826",[19],"Karima A2 - Kianjege - Mukangu - Ndimaini - Karatina & Kiburu - Kabonge",1002.0,1066.0,"n25",122],
  [2024,"national","135447",[21],"Muranga Town (Huhi Town Stn) - Karii Railway Stn - Muthingiriri - Marewa - Gakindu Bridge - Wandaka - Gikuu- Kayuyu - Mirira",37.0,46.0,"n25",122],
  [2024,"national","133924",[21],"Gatanga - Kionyo - Nyaga - Mukurwe - Githiri - Mariaini Road & Jnct Muthandi- Mbugiti-Kagarie Loop",744.0,783.0,"n25",123],
  [2024,"national","135403",[7],"Junction B8 - Masalani",605.0,698.0,"n25",123],
  [2024,"national","133927",[47],"Indian Bazaar-Ndumberi- Ting’Ang’A- Riabai.Kist- Njathaini& Access To Starehe Girls Road",477.0,663.0,"n25",123],
  [2024,"national","133928",[11],"Isiolo Town Roads Lot 1",367.0,394.0,"n25",123],
  [2024,"national","135430",[30],"Oinamoi-",1309.0,1440.0,"n25",123],
  [2024,"national","133923",[33],"Kilgoris -",802.0,916.0,"n25",123],
  [2024,"national","n25-p124-155",[26,27],"Simat – Lemook – Kipkaren Selia – Kapkatembo & Kaplemur – Kabiet & St. Theresa – Centre Kwanza (Sugoi B Dispensary) Roads",1958.0,2146.0,"n25",124],
  [2024,"national","134114",[22,47],"Muigai Inn- Ichaweri-Gatundu- Kang’Oo, Kibichoi- Ichaweri-Nembu- Gachika, Broadway- Kiandutu-Athena- Engen-Kiaganjo- Muthaiga And ",4657.0,4790.0,"n25",124],
  [2024,"national","133899",[27,28],"Moiben – Chebororwa – Kapcherop – Kachibora",2059.0,2133.0,"n25",124],
  [2024,"national","135473",[35],"Sigowet- Chepkemel- Kitere.Chepkemel- Kapsorok-Soko Huru",1240.0,1256.0,"n25",124],
  [2024,"national","133844",[27],"Naiberi – Moiben & Jctn Marulla – Koitoror Loop Road.",1353.0,1355.0,"n25",124],
  [2024,"national","n25-p125-167",[29],"- Chepterit - Barsombe - Kipsigilai",1668.0,1745.0,"n25",125],
  [2024,"national","134111",[41,46],"Kodiaga- Wagai- Onyinyore.Akala And Nyangweso-Jn, B1 Muhanda (D248.E386) Nyamira - Igonga - Gesonso - Nyabioto ; Nyamatutu - Mogum",625.0,890.0,"n25",125],
  [2024,"national","n25-p125-169",[45],"- Chisaro - Jnc A1; 5 .Ekiendege - Chisaro – Mwata;  6. Motonto - Suneka – Nyagwekoa; 7 Suneka – Kiabusura; 8 Riana - Mwata - Jnc ",2273.0,2414.0,"n25",125],
  [2024,"national","133825",[19],"Access To Karatina University",281.0,372.0,"n25",126],
  [2024,"national","133930",[2],"Jcn A14(Lungalunga)- Vanga.Jego- Majoreni.Jcn A14(Kanana)- Shimoni Road",1352.0,1513.0,"n25",126],
  [2024,"national","134104",[21],"Gakira – Ngonda – Mununga, Gakonya – Mahuaini & Mukuyu – Kambirwa – Mirira.Jcn A2 Roads",1447.0,1712.0,"n25",126],
  [2024,"national","133830",[21,22],"Mugeka- Thuita- Kiria Ini, Kagumoini- Karugia & Mataara- Gacharage Road",968.0,1059.0,"n25",126],
  [2024,"national","135441",[31],"Lamuria- Ngobit-Withare-Jnct B5, Jnct B5 (Solio)- Lamuria And Jnct B5 (Gatemu)Ngobit Girls High School- Kihara Primary School",834.0,889.0,"n25",127],
  [2024,"national","135405",[10],"Laisamis - Ngurunit",535.0,653.0,"n25",127],
  [2024,"national","133853",[32,33],"Elementaita - Mau Narok",706.0,720.0,"n25",127],
  [2024,"national","135472",[21,22],"Sabasaba- Kamahuha- Kaharati.Sabasaba (C71)-Mbogoini- Mugumoini- Githembe- Gathimaini.Githemb e-Karuri-Kambi- Maragua.Mugumo Prima",83.0,193.0,"n25",127],
  [2024,"national","135480",[20],"Kerugoya(Ru tue) -Kiandieri - Gitumbi - Old Kangaita . Baricho - Njegas - Ngaru - Gakoigo - Ithare – Kabare . Gatuto - Mukinduri",1923.0,2009.0,"n25",127],
  [2024,"national","n25-p128-190",[26,27,32],"Moiben River - Kaplamai - Sibanga - Maili Saba - Bwayi - Maili Kumi Na Moja (D330)",856.0,876.0,"n25",128],
  [2024,"national","133932",[12],"Kangeta-",356.0,411.0,"n25",128],
  [2024,"national","133713",[44],"Masara- Sori",813.0,872.0,"n25",128],
  [2024,"national","133712",[22],"Gatukuyu - Matara",663.0,878.0,"n25",128],
  [2024,"national","n25-p128-197",[38],"Luanda - Esirulo - Magada",604.0,668.0,"n25",128],
  [2024,"national","133946",[33,34],"Ngong- Suswa",1812.0,2383.0,"n25",128],
  [2024,"national","133925",[22],"Gatundu- Mukinye- Juja.Gatundu-Gitati Ini- Karinga.Gatundu- Ituru-Kagumoini- Karinga Roads",1887.0,1892.0,"n25",128],
  [2024,"national","133936",[18,22],"Kibichoi- Kiganjo.Mundoro- Flyover.Gachika- Flyover.Kigaa- Thegi.Kiamwangi- Kahenia- Karembu.D424-",1081.0,1091.0,"n25",128],
  [2024,"national","134112",[42],"Maseno- Kombewa-Kalandini (D245)& Maseno Town",447.0,461.0,"n25",129],
  [2024,"national","n25-p129-209",[13],"Marimanti - Gatunga Road",804.0,1155.0,"n25",129],
  [2024,"national","135437",[43,44],"Motemorabu - Suba Kuria Nyangoge - Nyankore - Getonyanga - Masaba",411.0,747.0,"n25",129],
  [2024,"national","135429",[30,31],"Marigat- Muchongoi-Karandi, Ol Ngarua- Muhotetu-Jnct C77 & Muhotetu-Sipili Roads",2094.0,2205.0,"n25",129],
  [2024,"national","133902",[13],"Access- Chuka Univesisty",508.0,732.0,"n25",129],
  [2024,"national","133881",[45],"Mogonga- Kenyenya-Riokindo- Nyabitunwa.Riokind o-Magenche- Kenyenya.Mariba- Nyagancha-Eberege- Daraja.Riokindo- Kenyenya Ttc- Mage",1416.0,1500.0,"n25",129],
  [2024,"national","n25-p130-214",[18],"St.Joseph–Ol Kalau– Gichungo Munyeki– B20 Loop. Ol Kalou Township Roads",51.0,108.0,"n25",130],
  [2024,"national","133884",[45],"Metembe– Owalo– Rioma – Marani – Ng’Enyi– Bobaracho– Ragogo– Kegogi– Nyakoora– Rioma– Gesieka– Nyaore– Marani",939.0,949.0,"n25",130],
  [2024,"national","n25-p130-219",[31],"Ngaring'iru - Nairutia Ngobit",253.0,360.0,"n25",130],
  [2024,"national","133911",[27,29],"Timboroa – Meteitei – Songhor – Kopere & Kaiboi – Chepterwai – Kipkaren River ( Jn. A104) Roads",1509.0,1806.0,"n25",130],
  [2024,"national","134120",[37,40],"Ibokolo – Iindanglasia – Shianda -Malaba - Nambacha Road",494.0,526.0,"n25",130],
  [2024,"national","133829",[14],"Kiritiri -",296.0,402.0,"n25",130],
  [2024,"national","133910",[29],"Lessos- Namanjala",719.0,723.0,"n25",130],
  [2024,"national","n25-p131-225",[30],"(Up) Kipsaraman – Kinyach – Arror- Kipsaraman-Kinyach Section)",745.0,799.0,"n25",131],
  [2024,"national","135427",[23],"Todonyang - Lokitaung- Kalokol",1577.0,1586.0,"n25",131],
  [2024,"national","133879",[44],"Riosiri-Moi University(Rongo Campus), Ogwedhi- God Jope Centre",245.0,252.0,"n25",131],
  [2024,"national","135419",[20],"Mutithi – Kagio . Baricho- Getuya-Kagumo . Kagumo – Kiamaina –Gathuthuma – Gatwe . Kimicha – Canal . Ndaba – Kangai . Kandongu – K",1490.0,1751.0,"n25",131],
  [2024,"national","152442",[22],"E495 Ndaragu (A2)- Mangu (C66) Bob Harris Road",188.0,344.0,"n25",131],
  [2024,"national","133841",[27,29],"Danger - Chemswa - Cheptiret - Kesses - Lessos - Jn C36 - Cheptiret - Moi University & Himak - Nandi Hills Road",1166.0,1190.0,"n25",131],
  [2024,"national","133943",[33],"Mulot- Sogoo-Tendwet- Saptet & Sogoo- Ololunga",746.0,749.0,"n25",131],
  [2024,"national","135435",[37],"Kakamega-",452.0,456.0,"n25",131],
  [2024,"national","n25-p132-233",[43],"– Pala – Kanyadhiang .Centre – Kilusi – Opanga – Ramba Roads",704.0,757.0,"n25",132],
  [2024,"national","135439",[13],"Keria- Kathwana",208.0,398.0,"n25",132],
  [2024,"national","133945",[22],"Ngecha- Gitangu- Kanjeru.Gitangu(Kar ia)- Nyathuna.Ngecha- Mahinga-Site (Jnct 104). Kabocha- Gikuni-Mukui Karura.Zambezi- Kahuho- ",720.0,811.0,"n25",132],
  [2024,"national","n25-p133-244",[21],"Mabae-Kirwara- Ithangariri-Gatunyu. Gituamba- kiawahiga-Murake- Gatanga Girls & John Demethew Road (Kiriemu - Gathaiti)",42.0,409.0,"n25",133],
  [2024,"national","133962",[19],"Karatina Slaughter House- Ragati-Unjiru- Ihwagi-Gaikuyu- Gitunduti-Kabiru-Ini",346.0,413.0,"n25",133],
  [2024,"national","133707",[23,24],"Lodwar – Lorugum – Lorengippi –Db – Loya –Kanyao – Alale – Nayuapong – Db –Turkana",444.0,528.0,"n25",133],
  [2024,"national","n25-p134-252",[19,20],"Karogoto,Gatiki- Ndimaini.River Sagana-JnE560 Gathagara (Mukurweini), Karundudu-D4340- Mungetho Roads",219.0,376.0,"n25",134],
  [2024,"national","135412",[16],"Matuu - Ekalakal - Kangulu & Jnctn C439",33.03,71.03,"n25",134],
  [2024,"national","133935",[22],"Kerwa - Thigio.Thigio - Kikuyu.Thigio - Kamangu .Keroe - Makutano",332.0,497.0,"n25",134],
  [2024,"national","133903",[12],"Nkubu - Rubiri - Kamurita",70.0,80.0,"n25",134],
  [2024,"national","133959",[18,21,22],"U-G29664 Kamunyu A. U- G29671 Kamunyu B.U-G29572 Gathiaka - Gathuya. Marigi Gategi. Cununuki - Gacharage. Gitwe Kiganjo. Kahata - ",351.0,365.0,"n25",134],
  [2024,"national","n25-p134-263",[45],"Kiendege - Eberege - Gachuba -Keumbu",101.0,113.0,"n25",134],
  [2024,"national","133939",[9],"Mandera- Fino",439.0,456.0,"n25",135],
  [2024,"national","133956",[27,47],"Soy-Serekea- Kilimani-Turbo, JNCT (B14) Nangil - Ziwa Machine - Ziwa Sirikwa & Ziwa Sirikwa - Kerotet - Maji Mazuri - Moi's Bridge",592.0,831.0,"n25",135],
  [2024,"national","133882",[45],"Keboko- Nyangusu- Nyamache-Nyacheki Roads",334.0,341.0,"n25",135],
  [2024,"national","133954",[36],"Silibwet - Merigi - Kapkimolwa - Jnc B3 . Longisa - kembu - Hemaner - Tegat - jnc D236",285.0,416.0,"n25",135],
  [2024,"national","133950",[45],"Omoringamu - Kenyenya - Motonto . Parainye - Mesesi- Tabaka . Bonyancha - Nyabisiongororo . Iyabe- Sengera - Nyansara . Sengera - ",397.0,410.0,"n25",135],
  [2024,"national","n25-p135-274",[36],"Chebunyo- Longisa Road",296.0,310.0,"n25",135],
  [2024,"national","n25-p136-275",[19],"Ihururu, Ndugamano – Gura. Ndugamano - Gachatha, & Gachatha – Kangaita – Ithekahuno - Gatiki Roads",134.0,506.0,"n25",136],
  [2024,"national","135499",[33],"Kilgoris- Logorian",291.0,568.0,"n25",136],
  [2024,"national","135456",[19,21],"Thaara – Karaba – Muthuthini – Gikondi, & Gaikundo – Gakindu - Gikondi – Mukurweini Roads",119.0,571.0,"n25",136],
  [2024,"national","n25-p136-279",[18],"Ndemi - Wanjohi- Ndunyu Njeru",583.0,589.0,"n25",136],
  [2024,"national","146255",[12,47],"Kaelo - Kamukunji - Mutuati",93.0,344.0,"n25",136],
  [2024,"national","133722",[21],"Kerugia - Chui - Gitugi - Kagumoini- Kajama Road",20.0,24.0,"n25",136],
  [2024,"national","n25-p136-284",[46],"Amabuko & Manga - Motemumwamu",129.0,284.0,"n25",136],
  [2024,"national","146276",[20],"Kimbimbi - Kutus .Kimbimbi – Kajiji – Piai. Kti – Ithareri – Kianguenyi. Kirigu – Kianyaga . Kagaita - Mugumo Road",199.0,207.0,"n25",136],
  [2024,"national","134113",[43],"Mbita - Sindo",227.0,281.0,"n25",136],
  [2024,"national","n25-p137-289",[3],"Mwakirunge - Kaloleni",30.0,58.0,"n25",137],
  [2024,"national","152846",[6],"(A23) Mto Mwagodi – Dawida - Mbale -Wundanyi - Bura Junction (A23) Road",19.0,22.0,"n25",137],
  [2024,"national","133944",[18,32],".13545.13545 0Ndaragwa - Maili Kumi .Ndaragwa - Kanyagia - Subuku. Ndaragwa-Ngamini Uruko. Jnc B- Karagoini Secondary School- Waka",223.0,227.0,"n25",137],
  [2024,"national","152834",[47],"Kamukunji Kisanana   - Kapkitur",270.0,272.0,"n25",137],
  [2024,"national","n25-p138-294",[21,22],"Raini, Jnct, Kaspat Road, Nduota - Gathanga – Kiguaro, Jnct (Banana-Raini Road) - Karuri High School - Jnct .(Banana - Ndenderu) R",418.0,569.0,"n25",138],
  [2024,"national","152836",[37,40],"Lunza - Shika - Ikolomani . Manyunza - Dido. Harambee - Shitsisori. Malaba - Khanga -Mushiba - Harambee. Ikonyoro - Isonga (Phase ",95.0,168.0,"n25",139],
  [2024,"national","152835",[7,22],"A2 Juja - Juja Farm - Munyu - Jnc A3 Garissa Road",125.0,179.0,"n25",139],
  [2024,"national","146280",[12],"Jnct A2 Kwa Mumero- Kithithina Primary– Jnct A2 Mia Moja. Jnct A2 Timau – Rugirando - Ngusishi Jnct A2 & Jnct A2 Makutano - X Lewa",119.0,156.0,"n25",139],
  [2024,"national","146256",[14],"Muvakari - Kanyuambora.Wets Access.Kanyuambor a – Kamomo - Kageri.Access to Gatatha primary – Kwa Muindi, Access to Kathagutari pr",265.0,287.0,"n25",140],
  [2024,"national","146230",[20,42],"Ichamara – Thangathi – Rutune – Kariru – Kimathi . Mihuti – Rutune And Maseno – River Sagana – Githuaini – A2 Kariti Roads",79.0,177.0,"n25",140],
  [2024,"national","156111",[18],"Jnct C69 Engineer – Mbiginano – Gathara . Jnct C69 Tulaga – Gathara – Kianguyo – Ha Benjamin – Jnc C69 Engineer. Access Roads To M",120.0,144.0,"n25",140],
  [2024,"national","152844",[28],"Kabichbich - Kapcherop",23.0,27.0,"n25",141],
  [2024,"national","146231",[45],"Itumbe- Motonto-Baraine- Sameta- Igare.Riakemoni- Mosoro-Ogembo",15.0,25.0,"n25",141],
  [2024,"national","137403",[39],"Mayanja- Bisunu-Sirisia- Marikisi",88.0,91.0,"n25",141],
  [2024,"national","n25-p142-320",[19],"Kwa Meja-Gathaithi- C515 Muthinga",109.0,493.0,"n25",142],
  [2024,"national","146223",[37],"Mumias - Musanda.",30.0,299.0,"n25",142],
  [2024,"national","146277",[20],"Sagana- Kathaka-Thiguku. Miruri-Mahigaini- Nyamindi- Kiumbuini",207.0,338.0,"n25",142],
  [2024,"national","n25-p142-326",[38],"Magada-Wemilabi- Luanda",35.0,50.0,"n25",142],
  [2024,"national","n25-p142-328",[43],"C20)- Oboke- Rangwe Road",87.0,93.0,"n25",142],
  [2024,"national","121901",[22,47],"Waiyaki Way -Redhill Link Road",3656.0,3676.0,"n25",142],
  [2024,"national","122101",[47],"Acess to Ruai Police Station",126.0,133.0,"n25",142],
  [2024,"national","123101",[22],"Githurai Kimbo Phase II",397.0,423.0,"n25",142],
  [2024,"national","n25-p143-337",[45,46],"Kiogoro By pass, Kiogoro – Kegati By Pass, Nyakoe – Kegati By Pass, Suneka – Nyakoe By Pass And Major Link Roads Within Kisii Town",590.0,633.0,"n25",143],
  [2024,"national","n25-p143-339",[22,47],"Nairobi Eastern Bypass",9800.0,9803.0,"n25",143],
  [2024,"national","125001",[47],"Nairobi Roads Rapid Decongestion Programme Phase II",189.0,219.0,"n25",143],
  [2024,"national","125101",[34,47],"Dualling Of Ngong Road Phase II (ADAMS ARCADE - NGONG TOWN- KISERIAN, KAREN- BOMAS)",2070.0,2110.0,"n25",143],
  [2024,"national","125601",[31],"Nyahururu Bypass",317.0,344.0,"n25",143],
  [2024,"national","152857",[9],"Mandera Town Roads-Phase 1",407.0,736.0,"n25",143],
  [2024,"national","152858",[10],"Marsabit",200.0,316.0,"n25",143],
  [2024,"national","139501",[16,22],"Kangundo Road - Greater Eastern Bypass Link Road -Phase I",1014.0,1165.0,"n25",144],
  [2024,"national","139888",[22],"Hunters - Githurai Link Road",331.0,608.0,"n25",144],
  [2024,"national","143801",[34,47],"Construction Of Valley Road.Ngong Road. Nyerere Road Interchange And Upper Hill. Haile Selassie Overpass",477.0,514.0,"n25",144],
  [2024,"national","144001",[45],"Kisii By-Pass Phase II",163.0,213.0,"n25",144],
  [2024,"national","144101",[34],"Kajiado Access Roads",184.0,229.0,"n25",144],
  [2024,"national","144301",[16,47],"Kamiti Corner - Kasarani - Mwiki - Ruai - Kangundo Roads",191.0,222.0,"n25",144],
  [2024,"national","144501",[33],"Narok Town Roads",281.0,361.0,"n25",144],
  [2024,"national","147201",[22],"Githurai Kimbo Phase III",490.0,503.0,"n25",144],
  [2024,"national","151601",[43],"Homabay Town Roads Phase 1",138.0,183.0,"n25",144],
  [2024,"national","147801",[14],"Access to Embu University",242.0,254.0,"n25",144],
  [2024,"national","153301",[12],"Construction of Meru Link Roads",294.0,384.0,"n25",144],
  [2024,"national","151701",[16],"Mlolongo- Athi River Joska",695.0,718.0,"n25",145],
  [2024,"national","152601",[20],"Kirinyaga Town Roads",571.0,631.0,"n25",145],
  [2024,"national","n25-p145-370",[8],"of Tarbaj Town Roads",143.0,166.0,"n25",145],
  [2024,"national","159801",[11],"Isiolo Town Roads",132.0,152.0,"n25",145],
  [2024,"national","161501",[47],"Nairobi ITS Establishment and Junctions Improvement Project Phase I",115.0,168.0,"n25",145],
  [2024,"national","135487",[1,3],"Jomvu Kuu - Jitoni - Rabai",728.0,763.0,"n25",145],
  [2024,"national","135461",[3],"Old Malindi Road",564.0,604.0,"n25",146],
  [2024,"national","126339",[27,47],"A104 - Old Nairobi RD, Elgon View- Eldoret Poly, Rivatex Kipkaren - A104 (Southern Ring Road), Kenya Service Kapsoya - Munyaka – H",1025.0,1048.0,"n25",146],
  [2024,"national","133813",[1,16],"Upgrading To Bitumen Standards & Maintenance Of Machakos-Mombasa Road-Lukenya (K4) Roads",524.0,528.0,"n25",146],
  [2024,"national","126386",[12],"Maua Town Roads",749.0,776.0,"n25",146],
  [2024,"national","133852",[32],"Nakuru CBD Roads",1318.0,1353.0,"n25",146],
  [2024,"national","135459",[7],"County Road & Link Road - Garissa Ndogo Sankuri",432.0,453.0,"n25",147],
  [2024,"national","135460",[8],"Wajir Bypass",354.0,426.0,"n25",147],
  [2024,"national","120901",[7],"Garissa Township Roads",162.0,328.0,"n25",147],
  [2024,"national","152828",[24],"Kapenguria Township Roads",325.0,365.0,"n25",147],
  [2024,"national","n25-p147-398",[2],"Ukunda Towship Roads",485.0,507.0,"n25",147],
  [2024,"national","135467",[7],"Sankuri- Bulla - Madina Road - Garissa",110.0,127.0,"n25",147],
  [2024,"national","143178",[19],"Othaya Town Roads",320.0,376.0,"n25",147],
  [2024,"national","n25-p147-410",[19],"of roads in Nyeri town",201.0,261.0,"n25",147],
  [2024,"national","152854",[9],"Banisa Town roads",102.0,133.0,"n25",148],
  [2024,"national","152853",[8],"Bute Town Roads",106.0,171.0,"n25",148],
  [2024,"national","126397",[8],"Eldas Township Roads",103.0,123.0,"n25",148],
  [2024,"national","133798",[9],"Mandera Town Roads Phase II",99.0,122.0,"n25",148],
  [2024,"national","n25-p148-425",[47],"Starehe Housing Project",123.0,330.0,"n25",148],
  [2024,"national","164903",[47],"Access to Ruai Housing Project",100.0,126.0,"n25",148],
  [2024,"national","164904",[47],"Access to Mariguini Housing",76.0,112.0,"n25",148],
  [2025,"national","135421",[21],"Gati-Iguru – Ithanga – Mithini – Kirimiri – Gakungu / Gakungu – Makuyu – Kamahuha –",2554.0,3028.0,"n26",114],
  [2025,"national","134105",[24,28],"Kamatira - Cheptongei",2543.0,2762.0,"n26",114],
  [2025,"national","109501",[32,36],"Mauche – Bombo – Olenguruone – Kiptagich – Silibwet",3086.0,3195.0,"n26",114],
  [2025,"national","133828",[14],"Embu Hsp - Kathangariri - Kiajokoma - Runyenjes - Mugui - Mbui Njeru - Kanja - Sikago",2598.0,2886.0,"n26",114],
  [2025,"national","109201",[22],"Ruaka-Banana- Limuru (D407) - Ngecha (E423)&Thogoto- Gikambura-Mutarakwa",2824.0,3153.0,"n26",114],
  [2025,"national","133858",[37,41],"Butere-Sidindi &Butere(Bukolwe)- Musanda-Bungasi-Sigomere- Ugunja Roads",1978.0,2094.0,"n26",115],
  [2025,"national","135426",[27],"Soy-Kipsangui- Kabenes & Eldoret - Kiplombe- Soy",1726.0,1853.0,"n26",115],
  [2025,"national","146209",[26,28],"Bugar - Chebiemit / Jnct D329 (Kaplolo) - Kaplamai - Jnct C50 Kruger Farm",686.0,1030.0,"n26",116],
  [2025,"national","133717",[40],"Malaba - Angurai - Malakisi & Angurai- Moding- Kakamer",1205.0,1340.0,"n26",116],
  [2025,"national","134108",[18,35],"Brooke Bond - Maili - Nne - Kpkelion - Londiani/ Maili Nne - Chepseon",1398.0,1493.0,"n26",116],
  [2025,"national","133915",[33,36],"Soimet - Kapletundo- Mogogosiek & Kapletundo - Kapngoken-Kilgoris- Olososayiet Roads",1402.0,1450.0,"n26",116],
  [2025,"national","133715",[39],"Lwakakha - Korosiondet – Tulienge- Sirisia -Namwela – Chwele",1395.0,1503.0,"n26",116],
  [2025,"national","133703",[12],"Athi-Kimongoro- Nkinja-Ugoti-Katithine, Auki Athii-Gaiti, Kijiji-Thii-Gaiti Roads And Access To Meru",1105.0,1371.0,"n26",117],
  [2025,"national","133817",[17],"Sultan Hamud Kasikeu-Wautu-Kyambeke- Kikoko(D515)",900.0,1281.0,"n26",117],
  [2025,"national","133826",[19],"Karima A2 - Kianjege - Mukangu - Ndimaini - Karatina & Kiburu - Kabonge",1066.0,1298.0,"n26",117],
  [2025,"national","135447",[21],"Muranga Town (Huhi Town Stn) - Karii Railway Stn - Muthingiriri - Marewa - Gakindu Bridge - Wandaka - Gikuu- Kayuyu - Mirira",46.0,1044.0,"n26",117],
  [2025,"national","133924",[21],"Gatanga - Kionyo - Nyaga - Mukurwe - Githiri - Mariaini Road & Jnct Muthandi-Mbugiti-Kagarie",783.0,801.0,"n26",118],
  [2025,"national","135403",[7],"Junction B8 - Masalani",785.0,828.0,"n26",118],
  [2025,"national","133927",[47],"Indian Bazaar- Ndumberi-Ting’Ang’A- Riabai/Kist-Njathaini& Access To Starehe Girls",663.0,709.0,"n26",118],
  [2025,"national","135430",[30],"Oinamoi-Kapluk- Barwessa",1440.0,1605.0,"n26",119],
  [2025,"national","133923",[33],"Kilgoris - Shartuka- Soit - Markan- Emurua Dikirr",843.0,1018.0,"n26",119],
  [2025,"national","135475",[27],"Rivatex – Simat – Lemook – Kipkaren Selia – Kapkatembo & Kaplemur – Kabiet & St. Theresa –",2146.0,2629.0,"n26",119],
  [2025,"national","134114",[22,47],"Muigai Inn-Ichaweri- Gatundu-Kang’Oo, Kibichoi- Ichaweri-Nembu-Gachika, Broadway-Kiandutu-Athena- Engen-Kiaganjo-Muthaiga",4790.0,5077.0,"n26",119],
  [2025,"national","135473",[35],"Sigowet-Chepkemel- Kitere/Chepkemel-Kapsorok- Soko Huru",1375.0,1402.0,"n26",120],
  [2025,"national","133844",[27],"Naiberi – Moiben & Jctn Marulla – Koitoror Loop Road.",1725.0,1833.0,"n26",120],
  [2025,"national","135432",[29],"Moi`Sbridge - Kachibora / Tuigoin - Chepterit - Barsombe - Kipsigilai",1838.0,1866.0,"n26",121],
  [2025,"national","134111",[41],"Kodiaga-Wagai- Onyinyore/Akala And Nyangweso-Jn, B1 Muhanda (D248/E386)",890.0,1102.0,"n26",121],
  [2025,"national","n26-p121-97",[45],".Ekiendege - Chisaro – Mwata;  6. Motonto - Suneka – Nyagwekoa; 7 Suneka – Kiabusura; 8 Riana - Mwata - Jnc A1; 9 Ekiendege - Eker",2957.0,3011.0,"n26",121],
  [2025,"national","133825",[19],"Access To Karatina University",372.0,411.0,"n26",121],
  [2025,"national","133892",[46],"Mosobeti - Kebirigo",505.0,568.0,"n26",121],
  [2025,"national","134104",[21],"Gakira – Ngonda – Mununga, Gakonya – Mahuaini & Mukuyu – Kambirwa – Mirira/Jcn A2",1712.0,1865.0,"n26",122],
  [2025,"national","133830",[21,22],"Mugeka- Thuita- Kiria Ini, Kagumoini- Karugia & Mataara- Gacharage Road",1059.0,1148.0,"n26",122],
  [2025,"national","109301",[33],"Ololunga -Mukenyo",620.0,666.0,"n26",122],
  [2025,"national","135441",[31],"Lamuria-Ngobit- Withare-Jnct B5, Jnct B5 (Solio)-Lamuria And Jnct B5 (Gatemu)Ngobit Girls High",889.0,1241.0,"n26",123],
  [2025,"national","135405",[10],"Laisamis - Ngurunit",653.0,723.0,"n26",123],
  [2025,"national","133831",[24],"Makutano - Kacheliba -Konyao",1564.0,1957.0,"n26",123],
  [2025,"national","135472",[21],"Sabasaba-Kamahuha- Kaharati/Sabasaba (C71)- Mbogoini-Mugumoini- Githembe- Gathimaini/Githembe-",193.0,2103.0,"n26",123],
  [2025,"national","135480",[20],"Kerugoya(Rutue) - Kiandieri - Gitumbi - Old Kangaita / Baricho - Njegas - Ngaru - Gakoigo - Ithare – Kabare / Gatuto - Mukinduri",1100.0,1749.0,"n26",123],
  [2025,"national","133913",[46],"Kijauri - Nyansiongo- Raitigo-Metamaywa",1041.0,1150.0,"n26",123],
  [2025,"national","133932",[12],"Kangeta-Muutine Lare",411.0,578.0,"n26",124],
  [2025,"national","133716",[39],"Kapskwony - Kopsiro- Namwela Chwele (RWC 264)",1198.0,1884.0,"n26",124],
  [2025,"national","133713",[44],"Masara- Sori",684.0,986.0,"n26",124],
  [2025,"national","133712",[22],"Gatukuyu - Matara",878.0,943.0,"n26",124],
  [2025,"national","134122",[38],"Ekwanda -Luanda - Esirulo - Magada",668.0,721.0,"n26",124],
  [2025,"national","133946",[33,34],"Ngong-Suswa",2104.0,2215.0,"n26",124],
  [2025,"national","135407",[11],"Isiolo -Kiutine- Kina - Garbatula",924.0,1857.0,"n26",124],
  [2025,"national","133815",[21],"Kenol - Ngoleni - Kaani / Mutituni - Kaseve",773.0,1027.0,"n26",124],
  [2025,"national","n26-p125-149",[18,22],"Kiganjo/Mundoro- Flyover/Gachika- Flyover/Kigaa- Thegi/Kiamwangi-Kahenia- Karembu/D424-Wamita- Gathage/Kagera- Kigingo/E499       ",1091.0,1996.0,"n26",125],
  [2025,"national","134112",[42],"Maseno-Kombewa- Kalandini (D245)& Maseno Town",461.0,594.0,"n26",125],
  [2025,"national","134121",[13],"Chiakariga – Marimanti - Gatunga Road",1155.0,1562.0,"n26",125],
  [2025,"national","135437",[43,44],"Motemorabu - Suba Kuria Nyangoge - Nyankore - Getonyanga - Masaba",747.0,775.0,"n26",125],
  [2025,"national","135429",[30],"Marigat-Muchongoi- Karandi, Ol Ngarua- Muhotetu-Jnct C77 &",2205.0,2357.0,"n26",125],
  [2025,"national","133902",[13],"Access-Chuka Univesisty",732.0,901.0,"n26",125],
  [2025,"national","133881",[45],"Mogonga-Kenyenya- Riokindo- Nyabitunwa/Riokindo-",1500.0,1876.0,"n26",125],
  [2025,"national","135404",[8],"Odda -Bute-Danaba",1535.0,1565.0,"n26",126],
  [2025,"national","134110",[39],"Musikoma- Mungatsi &Myanga-Mateka Roads.",696.0,851.0,"n26",126],
  [2025,"national","134103",[31],"Narumoru - Ngaring'iru - Nairutia Ngobit",360.0,457.0,"n26",126],
  [2025,"national","133911",[27,29],"Timboroa – Meteitei – Songhor – Kopere & Kaiboi – Chepterwai – Kipkaren River ( Jn. A104) Roads",1686.0,1797.0,"n26",126],
  [2025,"national","134120",[37,40],"Ibokolo –Iindanglasia – Shianda -Malaba - Nambacha Road",526.0,556.0,"n26",126],
  [2025,"national","133829",[14],"Kiritiri - Siakago",293.0,447.0,"n26",126],
  [2025,"national","133910",[29],"Lessos-Namanjala",723.0,1469.0,"n26",126],
  [2025,"national","133847",[30],"Kabartonjo – (Up) Kipsaraman – Kinyach – Arror",609.0,617.0,"n26",126],
  [2025,"national","135427",[23],"Todonyang - Lokitaung- Kalokol",1586.0,2387.0,"n26",127],
  [2025,"national","133879",[44],"Riosiri-Moi University(Rongo Campus), Ogwedhi-God Jope Centre",252.0,489.0,"n26",127],
  [2025,"national","135419",[20],"Mutithi – Kagio / Baricho-Getuya-Kagumo / Kagumo – Kiamaina – Gathuthuma – Gatwe / Kimicha – Canal / Ndaba –",1751.0,1954.0,"n26",127],
  [2025,"national","152442",[22],"E495 Ndaragu (A2)- Mangu (C66) Bob Harris Road",344.0,462.0,"n26",127],
  [2025,"national","133841",[27,29],"Danger - Chemswa - Cheptiret - Kesses - Lessos - Jn C36 - Cheptiret - Moi",1190.0,1631.0,"n26",127],
  [2025,"national","133943",[33],"Mulot-Sogoo- Tendwet-Saptet & Sogoo- Ololunga",384.0,802.0,"n26",127],
  [2025,"national","133931",[43],"Kadel – Alara – Pala – Kanyadhiang /Centre – Kilusi – Opanga – Ramba Roads",488.0,501.0,"n26",127],
  [2025,"national","135451",[17],"Tawa-Nguluni-",62.0,65.0,"n26",127],
  [2025,"national","135439",[13],"Keria-Kathwana",398.0,460.0,"n26",128],
  [2025,"national","133945",[22],"Ngecha-Gitangu- Kanjeru/Gitangu(Karia)- Nyathuna/Ngecha-Mahinga- Site (Jnct 104)/ Kabocha- Gikuni-Mukui Karura/Zambezi-Kahuho-",811.0,1326.0,"n26",128],
  [2025,"national","133962",[19],"Karatina Slaughter House-Ragati-Unjiru-Ihwagi- Gaikuyu-Gitunduti-Kabiru-",413.0,571.0,"n26",128],
  [2025,"national","133812",[13],"Chogoria- Weru- Marima- Kiriani",162.0,284.0,"n26",128],
  [2025,"national","133707",[23,24],"Lodwar – Lorugum – Lorengippi –Db –Loya – Kanyao –Alale – Nayuapong",200.0,290.0,"n26",129],
  [2025,"national","146273",[20],"Hohwe Dam- Karogoto,Gatiki- Ndimaini/River Sagana-",376.0,711.0,"n26",129],
  [2025,"national","135412",[16],"Matuu - Ekalakal - Kangulu & Jnctn C439",325.0,389.0,"n26",129],
  [2025,"national","133903",[12],"Nkubu - Rubiri -",135.0,363.0,"n26",129],
  [2025,"national","133959",[21],"U-G29664 Kamunyu A/ U-G29671 Kamunyu B/U-G29572 Gathiaka - Gathuya/ Marigi Gategi/ Cununuki - Gacharage/",365.0,406.0,"n26",130],
  [2025,"national","133889",[45,46],"Kemera - Kiendege - Eberege - Gachuba -Keumbu",89.0,100.0,"n26",130],
  [2025,"national","146249",[38],"Gisambai- Shamakoko Road",418.0,584.0,"n26",130],
  [2025,"national","135408",[12],"Mikinduri – Kunati -",89.0,96.0,"n26",130],
  [2025,"national","133956",[27,47],"Soy-Serekea- Kilimani-Turbo, JNCT (B14) Nangil - Ziwa Machine -",646.0,888.0,"n26",130],
  [2025,"national","133882",[45],"Keboko-Nyangusu- Nyamache-Nyacheki Roads",341.0,844.0,"n26",130],
  [2025,"national","133954",[36],"Silibwet - Merigi - Kapkimolwa - Jnc B3 / Longisa - kembu - Hemaner -",416.0,632.0,"n26",131],
  [2025,"national","133950",[45],"Omoringamu - Kenyenya - Motonto / Parainye - Mesesi- Tabaka / Bonyancha - Nyabisiongororo /  Iyabe- Sengera -Nyansara / Sengera - ",410.0,1512.0,"n26",131],
  [2025,"national","146248",[36],"Kyangong- Chebunyo- Longisa Road",310.0,809.0,"n26",131],
  [2025,"national","135486",[19],"Ihwa - Ihururu, Ndugamano – Gura/ Ndugamano - Gachatha, &",480.0,506.0,"n26",131],
  [2025,"national","135499",[33],"Kilgoris- Logorian",568.0,1276.0,"n26",131],
  [2025,"national","135456",[19,21],"Thaara – Karaba – Muthuthini – Gikondi, & Gaikundo – Gakindu -",515.0,530.0,"n26",131],
  [2025,"national","146255",[12,47],"Kaelo - Kamukunji - Mutuati",344.0,367.0,"n26",131],
  [2025,"national","133722",[21],"Kerugia - Chui - Gitugi - Kagumoini- Kajama Road",24.0,74.0,"n26",132],
  [2025,"national","146217",[46],"Gekano - Amabuko & Manga - Motemumwamu",284.0,352.0,"n26",132],
  [2025,"national","146276",[20],"Kimbimbi - Kutus /Kimbimbi – Kajiji – Piai/ Kti – Ithareri – Kianguenyi/",207.0,210.0,"n26",132],
  [2025,"national","134113",[43,44],"Mbita - Sindo - Kiabuya - Karungu",281.0,589.0,"n26",132],
  [2025,"national","152839",[3],"Bamba - Ganze - Kilifi",40.0,234.0,"n26",132],
  [2025,"national","152840",[1,3],"Bamburi - Mwakirunge - Kaloleni",58.0,297.0,"n26",132],
  [2025,"national","152846",[6],"(A23) Mto Mwagodi – Dawida - Mbale - Wundanyi - Bura Junction",22.0,278.0,"n26",132],
  [2025,"national","133944",[18,32],"/135450Ndaragwa - Maili Kumi /Ndaragwa - Kanyagia - Subuku/",227.0,311.0,"n26",132],
  [2025,"national","152834",[47],"Kamukunji - Kisanana - Kapkitur - Mugurin - Laka Bogoria/",272.0,1156.0,"n26",133],
  [2025,"national","133721",[21,22],"Kiambu-Raini, Jnct, Kaspat Road, Nduota - Gathanga – Kiguaro, Jnct (Banana-Raini Road) - Karuri High School - Jnct /(Banana - Nden",569.0,636.0,"n26",133],
  [2025,"national","152845",[19,31],"Tagwa- Mbiriri- Warazo- Jet/Richardson- Maragima/Karkulet- Naromoru Girls/Muriru- Burguret-A2 Nyumba Round- Mlima Kenya Secondary/",479.0,883.0,"n26",133],
  [2025,"national","152836",[37],"Lunza - Shika - Ikolomani / Manyunza - Dido/ Harambee - Shitsisori/",168.0,272.0,"n26",134],
  [2025,"national","152835",[7,22],"A2 Juja - Juja Farm - Munyu - Jnc A3 Garissa Road",179.0,342.0,"n26",134],
  [2025,"national","146280",[12],"Jnct A2 Kwa Mumero- Kithithina Primary– Jnct A2 Mia Moja/ Jnct A2 Timau – Rugirando - Ngusishi Jnct A2 & Jnct A2 Makutano - X Lewa",156.0,299.0,"n26",134],
  [2025,"national","146258",[32],"Kiambiriria - Kuresoi - Chepsir",204.0,347.0,"n26",134],
  [2025,"national","133793",[26,39],"Naitiri – Misikhu / Nzoia Bridge – Matunda/Access roads to",135.0,158.0,"n26",134],
  [2025,"national","146256",[14],"Muvakari - Kanyuambora/Wets Access/Kanyuambora – Kamomo - Kageri/Access to Gatatha primary – Kwa",287.0,518.0,"n26",134],
  [2025,"national","156111",[18],"Jnct C69 Engineer – Mbiginano – Gathara / Jnct C69 Tulaga – Gathara – Kianguyo – Ha Benjamin – Jnc C69 Engineer/ Access Roads To M",144.0,390.0,"n26",134],
  [2025,"national","152844",[28],"Kabichbich - Kapcherop",27.0,267.0,"n26",135],
  [2025,"national","137403",[39],"Mayanja-Bisunu- Sirisia-Marikisi",91.0,198.0,"n26",135],
  [2025,"national","146262",[19],"Jnct C513 Kwa Meja-Gathaithi-C515",493.0,572.0,"n26",136],
  [2025,"national","146223",[37],"Mumias - Musanda.",299.0,356.0,"n26",136],
  [2025,"national","146277",[20],"Sagana-Kathaka- Thiguku/ Miruri-Mahigaini-",338.0,534.0,"n26",136],
  [2025,"national","146222",[38],"Mbale-Magada- Wemilabi-Luanda",50.0,130.0,"n26",137],
  [2025,"national","133960",[43],"Nyaburu (Jnc C20)- Oboke-Rangwe Road",93.0,179.0,"n26",137],
  [2025,"national","100301",[7,11],"Nuno - Modogashe Road Project",6924.0,7891.0,"n26",137],
  [2025,"national","100402",[1,2],"MPARD Package 1: Miritini- Mwache Road including Kipevu Link Road",11275.0,12355.0,"n26",137],
  [2025,"national","140101140101",[1,2],"MPARD Package 2 - Mwache – Tsunza – Mteza",23719.0,25991.0,"n26",137],
  [2025,"national","140201140201",[1,2],"MPARD Package 3 - Mteza – Kibundani Section",4688.0,5137.0,"n26",137],
  [2025,"national","100601",[47],"Nairobi Southern Bypass",21733.0,21835.0,"n26",137],
  [2025,"national","101016",[41,42],"Dhohoye Bridge on Kisian - Usenge",545.0,727.0,"n26",137],
  [2025,"national","101106",[44],"EATTFP: One Stop Border Post at Isebania Crossing",379.0,392.0,"n26",137],
  [2025,"national","n26-p138-363",[26,39],"Rehabilitation Webuye - Kitale Road",6295.0,6395.0,"n26",138],
  [2025,"national","101207",[16],"KTSSP: Dualling Athi River - Machakos Turnoff Road",5665.0,5806.0,"n26",138],
  [2025,"national","101211",[35,42],"KTSSP: Interchange at Kericho Jn B1/C23 & Ahero Turnoff (Jn A1/B1)",1795.0,2225.0,"n26",138],
  [2025,"national","101306",[22,47],"NUTRIP: James Gichuru junction – Rironi",24917.0,29795.0,"n26",138],
  [2025,"national","101406",[23],"SS-EARTTDFP: Upgrading of Kalobeiyei",7455.0,7474.0,"n26",138],
  [2025,"national","101407",[23],"SS-EARTTDFP: Upgrading of Lokitaung",10659.0,11308.0,"n26",138],
  [2025,"national","154901",[2],"Lungalunga-",493.0,619.0,"n26",139],
  [2025,"national","102201",[10],"Marsarbit- Turbi Road",14186.0,14227.0,"n26",139],
  [2025,"national","102301",[10],"Turbi - Moyale Road",14107.0,14157.0,"n26",139],
  [2025,"national","111101",[31],"Rumuruti - Mararal Road (phase I)",3790.0,3829.0,"n26",140],
  [2025,"national","112501",[46],"Chebilat - Ikonge - Chabera Road",3326.0,3377.0,"n26",140],
  [2025,"national","112601",[7,15],"Kitui Turn Off- Mwingi- Garissa Road - Design",24.0,94.0,"n26",140],
  [2025,"national","115401",[42,44,45],"Isebania - Mukuyu - Kisii - Ahero Road (A1) Lot 1 & 2",9823.0,14749.0,"n26",141],
  [2025,"national","137001",[27],"Dualling of Eldoret Town -Design",24.0,57.0,"n26",141],
  [2025,"national","111001",[21],"Kangema - Gacharage Road",4307.0,4314.0,"n26",142],
  [2025,"national","119201",[4,5],"Garsen - Witu - Lamu Road(C112)",9945.0,10180.0,"n26",142],
  [2025,"national","120001",[1],"Changamwe- Magongo - Kwa Jomvu (A109L) Road dualling",3675.0,4765.0,"n26",142],
  [2025,"national","120101",[24],"Lomut Bridge",415.0,516.0,"n26",142],
  [2025,"national","134501",[28],"Nyaru - Iten",2075.0,2220.0,"n26",142],
  [2025,"national","159602",[11],"HoAGDP:Isiolo- Kula Mawe",3472.0,5908.0,"n26",142],
  [2025,"national","159603",[7,11],"HOAGDP: Kula Mawe - Modogashe",3844.0,6057.0,"n26",142],
  [2025,"national","159604",[8],"HOAGDP:Wajir- Tarbaj",915.0,1424.0,"n26",142],
  [2025,"national","159605",[8,9],"HOAGDP:Tarbaj- Kotulo",916.0,1812.0,"n26",142],
  [2025,"national","140601",[25],"Posta (Naibor) – Kisima - Maralal",2859.0,3011.0,"n26",143],
  [2025,"national","141901",[24,26],"Kitale - Morpus",1699.0,2027.0,"n26",143],
  [2025,"national","142301",[22,47],"EXIM: Nairobi Western Bypass",17810.0,18756.0,"n26",143],
  [2025,"national","142701",[22,47],"Dualling Muthaiga - Kiambu (C32) Design",91.0,121.0,"n26",143],
  [2025,"national","142801",[22,47],"Muthaiga - Kiambu - Ngewa Bypass (B30) Design",124.0,127.0,"n26",143],
  [2025,"national","150401",[22,35],"Kericho Northern Bypass",60.0,76.0,"n26",143],
  [2025,"national","156701",[22],"Construction of Mau",2659.0,2803.0,"n26",143],
  [2025,"national","157001",[19],"Construction of Mau Mau Road Lot 3",2210.0,2401.0,"n26",143],
  [2025,"national","152001",[18,21],"Njabini-Kinyona",1597.0,1859.0,"n26",143],
  [2025,"national","n26-p144-486",[28],"Barpello - Tot - Sigor Marich Pass Road Project Lot 1: Moru Barpello - Tot Junction (KM 178+115 - KM 218+375)",1046.0,1243.0,"n26",144],
  [2025,"national","150202",[28],"Construction of Barpello - Tot - Sigor Marich Pass Road Project Lot 2: Tot Junction - Chesogon - Kopasi River",830.0,982.0,"n26",144],
  [2025,"national","154401",[47],"Steel Bridges phase II(Tmall Flyover &Bridges on Msa&Langata Roads)",4325.0,4334.0,"n26",144],
  [2025,"national","154601",[1],"Construction of Makupa Bridge and Approaches",4131.0,4163.0,"n26",144],
  [2025,"national","153008",[8,10],"Wajir - Moyale (A14) Road",26.0,28.0,"n26",144],
  [2025,"national","163801",[35,42],"Construction of Mamboleo - Miwani - Chemelil - Muhoroni ( Kipsitet) Road Lot 1: Mamboleo Junction (A1) - Miwani",747.0,847.0,"n26",144],
  [2025,"national","164001",[10],"Shegel - Maikona and Maikoa Spur Roads and Town Roads",1097.0,1194.0,"n26",145],
  [2025,"national","163701",[7,11],"Construction of Garissa-Isiolo(A10) Road to Gravel Standards",2826.0,3836.0,"n26",145],
  [2025,"national","121901",[22,47],"Waiyaki Way -Redhill Link Road",3610.0,3718.0,"n26",147],
  [2025,"national","124401",[45,46],"Suneka – Kiogoro By pass, Kiogoro – Kegati By Pass, Nyakoe – Kegati By Pass, Suneka – Nyakoe By Pass And Major Link Roads Within K",633.0,937.0,"n26",147],
  [2025,"national","124801",[22,47],"Dualling of Nairobi Eastern Bypass",9803.0,10712.0,"n26",147],
  [2025,"national","125001",[47],"Nairobi Roads Rapid Decongestion Programme Phase II",190.0,249.0,"n26",147],
  [2025,"national","125101",[34,47],"Dualling Of Ngong Road Phase II (ADAMS ARCADE - NGONG TOWN- KISERIAN, KAREN- BOMAS)",2110.0,2177.0,"n26",147],
  [2025,"national","125601",[31],"Nyahururu Bypass",344.0,541.0,"n26",147],
  [2025,"national","152857",[9],"Mandera Town Roads-Phase 1",736.0,767.0,"n26",148],
  [2025,"national","152858",[10],"Marsabit Town Roads Phase I",316.0,634.0,"n26",148],
  [2025,"national","143801",[34,47],"Construction Of Valley Road/Ngong Road/ Nyerere Road Interchange And Upper Hill/ Haile Selassie Overpass",514.0,940.0,"n26",148],
  [2025,"national","144001",[45],"Kisii By-Pass Phase",213.0,297.0,"n26",148],
  [2025,"national","144101",[34],"Kajiado Access Roads",229.0,438.0,"n26",148],
  [2025,"national","144301",[16,47],"Kamiti Corner - Kasarani - Mwiki - Ruai - Kangundo Roads",222.0,265.0,"n26",148],
  [2025,"national","144501",[33],"Narok Town Roads",361.0,509.0,"n26",148],
  [2025,"national","147101",[34,47],"Ngong Road Phase II (JICA)",2822.0,2864.0,"n26",148],
  [2025,"national","151601",[43],"Homabay Town",183.0,415.0,"n26",148],
  [2025,"national","153301",[12],"Construction of Meru",384.0,628.0,"n26",148],
  [2025,"national","150701",[22],"Thika Town Roads",358.0,706.0,"n26",148],
  [2025,"national","150601",[34,47],"Ngong Road Foot Bridges",138.0,165.0,"n26",148],
  [2025,"national","159801",[11],"Isiolo Town Roads",152.0,434.0,"n26",149],
  [2025,"national","165001",[1],"Upgrading to Bitumen Standards of Mombasa Road (DEVKI) - Kinanie Park/ Kinanie Leather Park",587.0,711.0,"n26",149],
  [2025,"national","126339",[27,47],"A104 - Old Nairobi RD, Elgon View- Eldoret Poly, Rivatex Kipkaren - A104 (Southern Ring Road), Kenya Service Kapsoya - Munyaka – H",1048.0,1115.0,"n26",149],
  [2025,"national","135487",[1,3],"Jomvu Kuu - Jitoni - Rabai",763.0,845.0,"n26",150],
  [2025,"national","135461",[3],"Old Malindi Road",604.0,842.0,"n26",150],
  [2025,"national","133798",[9],"Mandera Town Roads Phase II",122.0,386.0,"n26",150],
  [2025,"national","152853",[8],"Bute Town Roads",171.0,413.0,"n26",150],
  [2025,"national","152828",[24],"Kapenguria Township Roads",245.0,429.0,"n26",150],
  [2025,"national","133809",[4],"Hola Township Roads",538.0,550.0,"n26",150],
  [2025,"national","152854",[9],"Banisa Town roads",133.0,343.0,"n26",150],
  [2025,"national","135465",[2],"Kwale & Ukunda Towship Roads",507.0,527.0,"n26",150],
  [2025,"national","126397",[8],"Eldas Township",123.0,224.0,"n26",150],
  [2025,"national","164906",[47],"Access to Kibera Housing Project",120.0,221.0,"n26",150],
  [2025,"national","120901",[7],"Garissa Township Roads",140.0,428.0,"n26",150],
  [2025,"national","164904",[47],"Access to Mariguini",112.0,205.0,"n26",151],
  [2025,"national","143178",[19],"Othaya Town Roads",376.0,416.0,"n26",151],
  [2025,"national","135467",[7],"Sankuri- Bulla -",127.0,285.0,"n26",151],
  [2025,"national","164903",[47],"Access to Ruai",126.0,197.0,"n26",151],
  [2026,"national","135421",[21],"Gati-Iguru – Ithanga – Mithini – Kirimiri – Gakungu / Gakungu – Makuyu – Kamahuha –",3028.0,3372.0,"n26",114],
  [2026,"national","134105",[24,28],"Kamatira - Cheptongei",2762.0,3083.0,"n26",114],
  [2026,"national","109501",[32,36],"Mauche – Bombo – Olenguruone – Kiptagich – Silibwet",3195.0,3346.0,"n26",114],
  [2026,"national","133828",[14],"Embu Hsp - Kathangariri - Kiajokoma - Runyenjes - Mugui - Mbui Njeru - Kanja - Sikago",2886.0,3034.0,"n26",114],
  [2026,"national","109201",[22],"Ruaka-Banana- Limuru (D407) - Ngecha (E423)&Thogoto- Gikambura-Mutarakwa",3153.0,3271.0,"n26",114],
  [2026,"national","133858",[37,41],"Butere-Sidindi &Butere(Bukolwe)- Musanda-Bungasi-Sigomere- Ugunja Roads",2094.0,2288.0,"n26",115],
  [2026,"national","135426",[27],"Soy-Kipsangui- Kabenes & Eldoret - Kiplombe- Soy",1853.0,2042.0,"n26",115],
  [2026,"national","146209",[26,28],"Bugar - Chebiemit / Jnct D329 (Kaplolo) - Kaplamai - Jnct C50 Kruger Farm",1030.0,1353.0,"n26",116],
  [2026,"national","133717",[40],"Malaba - Angurai - Malakisi & Angurai- Moding- Kakamer",1340.0,1514.0,"n26",116],
  [2026,"national","134108",[18,35],"Brooke Bond - Maili - Nne - Kpkelion - Londiani/ Maili Nne - Chepseon",1493.0,1693.0,"n26",116],
  [2026,"national","133703",[12],"Athi-Kimongoro- Nkinja-Ugoti-Katithine, Auki Athii-Gaiti, Kijiji-Thii-Gaiti Roads And Access To Meru",1371.0,1524.0,"n26",117],
  [2026,"national","133817",[17],"Sultan Hamud Kasikeu-Wautu-Kyambeke- Kikoko(D515)",1281.0,1298.0,"n26",117],
  [2026,"national","133826",[19],"Karima A2 - Kianjege - Mukangu - Ndimaini - Karatina & Kiburu - Kabonge",1298.0,1390.0,"n26",117],
  [2026,"national","133927",[47],"Indian Bazaar- Ndumberi-Ting’Ang’A- Riabai/Kist-Njathaini& Access To Starehe Girls",709.0,710.0,"n26",118],
  [2026,"national","135430",[30],"Oinamoi-Kapluk- Barwessa",1605.0,1689.0,"n26",119],
  [2026,"national","135475",[27],"Rivatex – Simat – Lemook – Kipkaren Selia – Kapkatembo & Kaplemur – Kabiet & St. Theresa –",2629.0,2950.0,"n26",119],
  [2026,"national","134114",[22,47],"Muigai Inn-Ichaweri- Gatundu-Kang’Oo, Kibichoi- Ichaweri-Nembu-Gachika, Broadway-Kiandutu-Athena- Engen-Kiaganjo-Muthaiga",5077.0,5349.0,"n26",119],
  [2026,"national","135473",[35],"Sigowet-Chepkemel- Kitere/Chepkemel-Kapsorok- Soko Huru",1402.0,1414.0,"n26",120],
  [2026,"national","133844",[27],"Naiberi – Moiben & Jctn Marulla – Koitoror Loop Road.",1833.0,2407.0,"n26",120],
  [2026,"national","135432",[29],"Moi`Sbridge - Kachibora / Tuigoin - Chepterit - Barsombe - Kipsigilai",1866.0,1975.0,"n26",121],
  [2026,"national","134111",[41],"Kodiaga-Wagai- Onyinyore/Akala And Nyangweso-Jn, B1 Muhanda (D248/E386)",1102.0,1152.0,"n26",121],
  [2026,"national","n26-p121-97",[45],".Ekiendege - Chisaro – Mwata;  6. Motonto - Suneka – Nyagwekoa; 7 Suneka – Kiabusura; 8 Riana - Mwata - Jnc A1; 9 Ekiendege - Eker",3011.0,3640.0,"n26",121],
  [2026,"national","134104",[21],"Gakira – Ngonda – Mununga, Gakonya – Mahuaini & Mukuyu – Kambirwa – Mirira/Jcn A2",1865.0,1929.0,"n26",122],
  [2026,"national","133830",[21,22],"Mugeka- Thuita- Kiria Ini, Kagumoini- Karugia & Mataara- Gacharage Road",1148.0,1229.0,"n26",122],
  [2026,"national","109301",[33],"Ololunga -Mukenyo",666.0,831.0,"n26",122],
  [2026,"national","135441",[31],"Lamuria-Ngobit- Withare-Jnct B5, Jnct B5 (Solio)-Lamuria And Jnct B5 (Gatemu)Ngobit Girls High",1241.0,1627.0,"n26",123],
  [2026,"national","133853",[32,33],"Elementaita - Mau Narok",833.0,879.0,"n26",123],
  [2026,"national","133831",[24],"Makutano - Kacheliba -Konyao",1957.0,2817.0,"n26",123],
  [2026,"national","135472",[21],"Sabasaba-Kamahuha- Kaharati/Sabasaba (C71)- Mbogoini-Mugumoini- Githembe- Gathimaini/Githembe-",2103.0,2793.0,"n26",123],
  [2026,"national","135480",[20],"Kerugoya(Rutue) - Kiandieri - Gitumbi - Old Kangaita / Baricho - Njegas - Ngaru - Gakoigo - Ithare – Kabare / Gatuto - Mukinduri",1749.0,2188.0,"n26",123],
  [2026,"national","133913",[46],"Kijauri - Nyansiongo- Raitigo-Metamaywa",1150.0,1565.0,"n26",123],
  [2026,"national","133716",[39],"Kapskwony - Kopsiro- Namwela Chwele (RWC 264)",1884.0,2202.0,"n26",124],
  [2026,"national","133713",[44],"Masara- Sori",986.0,1127.0,"n26",124],
  [2026,"national","133712",[22],"Gatukuyu - Matara",943.0,1288.0,"n26",124],
  [2026,"national","134122",[38],"Ekwanda -Luanda - Esirulo - Magada",721.0,806.0,"n26",124],
  [2026,"national","133946",[33,34],"Ngong-Suswa",2215.0,3257.0,"n26",124],
  [2026,"national","135407",[11],"Isiolo -Kiutine- Kina - Garbatula",1857.0,3139.0,"n26",124],
  [2026,"national","133815",[21],"Kenol - Ngoleni - Kaani / Mutituni - Kaseve",1027.0,1206.0,"n26",124],
  [2026,"national","n26-p125-149",[18,22],"Kiganjo/Mundoro- Flyover/Gachika- Flyover/Kigaa- Thegi/Kiamwangi-Kahenia- Karembu/D424-Wamita- Gathage/Kagera- Kigingo/E499       ",1996.0,3097.0,"n26",125],
  [2026,"national","134112",[42],"Maseno-Kombewa- Kalandini (D245)& Maseno Town",594.0,884.0,"n26",125],
  [2026,"national","135437",[43,44],"Motemorabu - Suba Kuria Nyangoge - Nyankore - Getonyanga - Masaba",775.0,921.0,"n26",125],
  [2026,"national","135429",[30],"Marigat-Muchongoi- Karandi, Ol Ngarua- Muhotetu-Jnct C77 &",2357.0,2815.0,"n26",125],
  [2026,"national","133902",[13],"Access-Chuka Univesisty",901.0,992.0,"n26",125],
  [2026,"national","133881",[45],"Mogonga-Kenyenya- Riokindo- Nyabitunwa/Riokindo-",1876.0,2083.0,"n26",125],
  [2026,"national","135404",[8],"Odda -Bute-Danaba",1565.0,1654.0,"n26",126],
  [2026,"national","134110",[39],"Musikoma- Mungatsi &Myanga-Mateka Roads.",851.0,1337.0,"n26",126],
  [2026,"national","133884",[45],"Metembe– Owalo– Rioma – Marani – Ng’Enyi– Bobaracho– Ragogo– Kegogi– Nyakoora– Rioma– Gesieka– Nyaore– Marani",101.0,2025.0,"n26",126],
  [2026,"national","134103",[31],"Narumoru - Ngaring'iru - Nairutia Ngobit",457.0,470.0,"n26",126],
  [2026,"national","133911",[27,29],"Timboroa – Meteitei – Songhor – Kopere & Kaiboi – Chepterwai – Kipkaren River ( Jn. A104) Roads",1797.0,1806.0,"n26",126],
  [2026,"national","134120",[37,40],"Ibokolo –Iindanglasia – Shianda -Malaba - Nambacha Road",556.0,573.0,"n26",126],
  [2026,"national","133829",[14],"Kiritiri - Siakago",447.0,477.0,"n26",126],
  [2026,"national","133910",[29],"Lessos-Namanjala",1469.0,2223.0,"n26",126],
  [2026,"national","133847",[30],"Kabartonjo – (Up) Kipsaraman – Kinyach – Arror",617.0,656.0,"n26",126],
  [2026,"national","135427",[23],"Todonyang - Lokitaung- Kalokol",2387.0,2398.0,"n26",127],
  [2026,"national","133879",[44],"Riosiri-Moi University(Rongo Campus), Ogwedhi-God Jope Centre",489.0,1142.0,"n26",127],
  [2026,"national","135419",[20],"Mutithi – Kagio / Baricho-Getuya-Kagumo / Kagumo – Kiamaina – Gathuthuma – Gatwe / Kimicha – Canal / Ndaba –",1954.0,2688.0,"n26",127],
  [2026,"national","152442",[22],"E495 Ndaragu (A2)- Mangu (C66) Bob Harris Road",462.0,557.0,"n26",127],
  [2026,"national","133841",[27,29],"Danger - Chemswa - Cheptiret - Kesses - Lessos - Jn C36 - Cheptiret - Moi",1631.0,2589.0,"n26",127],
  [2026,"national","133931",[43],"Kadel – Alara – Pala – Kanyadhiang /Centre – Kilusi – Opanga – Ramba Roads",501.0,794.0,"n26",127],
  [2026,"national","135451",[17],"Tawa-Nguluni-",65.0,829.0,"n26",127],
  [2026,"national","133708",[12],"Maua –Athiru –Kilili- National Park",430.0,443.0,"n26",128],
  [2026,"national","135439",[13],"Keria-Kathwana",460.0,559.0,"n26",128],
  [2026,"national","133945",[22],"Ngecha-Gitangu- Kanjeru/Gitangu(Karia)- Nyathuna/Ngecha-Mahinga- Site (Jnct 104)/ Kabocha- Gikuni-Mukui Karura/Zambezi-Kahuho-",1326.0,2358.0,"n26",128],
  [2026,"national","133962",[19],"Karatina Slaughter House-Ragati-Unjiru-Ihwagi- Gaikuyu-Gitunduti-Kabiru-",571.0,636.0,"n26",128],
  [2026,"national","133707",[23,24],"Lodwar – Lorugum – Lorengippi –Db –Loya – Kanyao –Alale – Nayuapong",290.0,332.0,"n26",129],
  [2026,"national","146273",[20],"Hohwe Dam- Karogoto,Gatiki- Ndimaini/River Sagana-",711.0,788.0,"n26",129],
  [2026,"national","135412",[16],"Matuu - Ekalakal - Kangulu & Jnctn C439",389.0,457.0,"n26",129],
  [2026,"national","133903",[12],"Nkubu - Rubiri -",363.0,579.0,"n26",129],
  [2026,"national","133959",[21],"U-G29664 Kamunyu A/ U-G29671 Kamunyu B/U-G29572 Gathiaka - Gathuya/ Marigi Gategi/ Cununuki - Gacharage/",406.0,563.0,"n26",130],
  [2026,"national","133889",[45,46],"Kemera - Kiendege - Eberege - Gachuba -Keumbu",100.0,113.0,"n26",130],
  [2026,"national","146249",[38],"Gisambai- Shamakoko Road",584.0,872.0,"n26",130],
  [2026,"national","135408",[12],"Mikinduri – Kunati -",96.0,238.0,"n26",130],
  [2026,"national","133939",[9],"Mandera-Fino",456.0,541.0,"n26",130],
  [2026,"national","133956",[27,47],"Soy-Serekea- Kilimani-Turbo, JNCT (B14) Nangil - Ziwa Machine -",888.0,1451.0,"n26",130],
  [2026,"national","133882",[45],"Keboko-Nyangusu- Nyamache-Nyacheki Roads",844.0,1125.0,"n26",130],
  [2026,"national","133954",[36],"Silibwet - Merigi - Kapkimolwa - Jnc B3 / Longisa - kembu - Hemaner -",632.0,917.0,"n26",131],
  [2026,"national","133950",[45],"Omoringamu - Kenyenya - Motonto / Parainye - Mesesi- Tabaka / Bonyancha - Nyabisiongororo /  Iyabe- Sengera -Nyansara / Sengera - ",1512.0,3074.0,"n26",131],
  [2026,"national","146248",[36],"Kyangong- Chebunyo- Longisa Road",809.0,1144.0,"n26",131],
  [2026,"national","135486",[19],"Ihwa - Ihururu, Ndugamano – Gura/ Ndugamano - Gachatha, &",506.0,626.0,"n26",131],
  [2026,"national","135499",[33],"Kilgoris- Logorian",1276.0,1298.0,"n26",131],
  [2026,"national","146217",[46],"Gekano - Amabuko & Manga - Motemumwamu",352.0,520.0,"n26",132],
  [2026,"national","146276",[20],"Kimbimbi - Kutus /Kimbimbi – Kajiji – Piai/ Kti – Ithareri – Kianguenyi/",210.0,287.0,"n26",132],
  [2026,"national","134113",[43,44],"Mbita - Sindo - Kiabuya - Karungu",589.0,1300.0,"n26",132],
  [2026,"national","152839",[3],"Bamba - Ganze - Kilifi",234.0,822.0,"n26",132],
  [2026,"national","152840",[1,3],"Bamburi - Mwakirunge - Kaloleni",297.0,611.0,"n26",132],
  [2026,"national","152846",[6],"(A23) Mto Mwagodi – Dawida - Mbale - Wundanyi - Bura Junction",278.0,772.0,"n26",132],
  [2026,"national","133944",[18,32],"/135450Ndaragwa - Maili Kumi /Ndaragwa - Kanyagia - Subuku/",311.0,315.0,"n26",132],
  [2026,"national","152834",[47],"Kamukunji - Kisanana - Kapkitur - Mugurin - Laka Bogoria/",1156.0,2350.0,"n26",133],
  [2026,"national","133721",[21,22],"Kiambu-Raini, Jnct, Kaspat Road, Nduota - Gathanga – Kiguaro, Jnct (Banana-Raini Road) - Karuri High School - Jnct /(Banana - Nden",636.0,855.0,"n26",133],
  [2026,"national","152845",[19,31],"Tagwa- Mbiriri- Warazo- Jet/Richardson- Maragima/Karkulet- Naromoru Girls/Muriru- Burguret-A2 Nyumba Round- Mlima Kenya Secondary/",883.0,1838.0,"n26",133],
  [2026,"national","152835",[7,22],"A2 Juja - Juja Farm - Munyu - Jnc A3 Garissa Road",342.0,621.0,"n26",134],
  [2026,"national","146280",[12],"Jnct A2 Kwa Mumero- Kithithina Primary– Jnct A2 Mia Moja/ Jnct A2 Timau – Rugirando - Ngusishi Jnct A2 & Jnct A2 Makutano - X Lewa",299.0,714.0,"n26",134],
  [2026,"national","146258",[32],"Kiambiriria - Kuresoi - Chepsir",347.0,769.0,"n26",134],
  [2026,"national","146256",[14],"Muvakari - Kanyuambora/Wets Access/Kanyuambora – Kamomo - Kageri/Access to Gatatha primary – Kwa",518.0,1245.0,"n26",134],
  [2026,"national","156111",[18],"Jnct C69 Engineer – Mbiginano – Gathara / Jnct C69 Tulaga – Gathara – Kianguyo – Ha Benjamin – Jnc C69 Engineer/ Access Roads To M",390.0,431.0,"n26",134],
  [2026,"national","152844",[28],"Kabichbich - Kapcherop",267.0,423.0,"n26",135],
  [2026,"national","137403",[39],"Mayanja-Bisunu- Sirisia-Marikisi",198.0,380.0,"n26",135],
  [2026,"national","172607",[16],"Phase 2: Community Road Syokimau and accesses",24.0,213.0,"n26",136],
  [2026,"national","146262",[19],"Jnct C513 Kwa Meja-Gathaithi-C515",572.0,588.0,"n26",136],
  [2026,"national","146223",[37],"Mumias - Musanda.",356.0,514.0,"n26",136],
  [2026,"national","146277",[20],"Sagana-Kathaka- Thiguku/ Miruri-Mahigaini-",534.0,665.0,"n26",136],
  [2026,"national","146222",[38],"Mbale-Magada- Wemilabi-Luanda",130.0,275.0,"n26",137],
  [2026,"national","133960",[43],"Nyaburu (Jnc C20)- Oboke-Rangwe Road",179.0,459.0,"n26",137],
  [2026,"national","100301",[7,11],"Nuno - Modogashe Road Project",7891.0,8082.0,"n26",137],
  [2026,"national","100402",[1,2],"MPARD Package 1: Miritini- Mwache Road including Kipevu Link Road",12355.0,12401.0,"n26",137],
  [2026,"national","140101140101",[1,2],"MPARD Package 2 - Mwache – Tsunza – Mteza",25991.0,27904.0,"n26",137],
  [2026,"national","140201140201",[1,2],"MPARD Package 3 - Mteza – Kibundani Section",5137.0,5911.0,"n26",137],
  [2026,"national","100601",[47],"Nairobi Southern Bypass",21835.0,21988.0,"n26",137],
  [2026,"national","101008",[42],"NCTIP: Rehabiliation of Nyamasaria - Kisian Road",8045.0,8144.0,"n26",137],
  [2026,"national","101016",[41,42],"Dhohoye Bridge on Kisian - Usenge",727.0,1115.0,"n26",137],
  [2026,"national","n26-p138-363",[26,39],"Rehabilitation Webuye - Kitale Road",6395.0,6478.0,"n26",138],
  [2026,"national","101207",[16],"KTSSP: Dualling Athi River - Machakos Turnoff Road",5806.0,6168.0,"n26",138],
  [2026,"national","101211",[35,42],"KTSSP: Interchange at Kericho Jn B1/C23 & Ahero Turnoff (Jn A1/B1)",2225.0,2289.0,"n26",138],
  [2026,"national","101306",[22,47],"NUTRIP: James Gichuru junction – Rironi",29795.0,33099.0,"n26",138],
  [2026,"national","101406",[23],"SS-EARTTDFP: Upgrading of Kalobeiyei",7474.0,7579.0,"n26",138],
  [2026,"national","101407",[23],"SS-EARTTDFP: Upgrading of Lokitaung",11308.0,11799.0,"n26",138],
  [2026,"national","154901",[2],"Lungalunga-",619.0,1099.0,"n26",139],
  [2026,"national","111101",[31],"Rumuruti - Mararal Road (phase I)",3829.0,3851.0,"n26",140],
  [2026,"national","112501",[46],"Chebilat - Ikonge - Chabera Road",3377.0,3453.0,"n26",140],
  [2026,"national","115401",[42,44,45],"Isebania - Mukuyu - Kisii - Ahero Road (A1) Lot 1 & 2",14749.0,16568.0,"n26",141],
  [2026,"national","115402",[42,45],"Lot 2 :Kisii-Ahero Section",14571.0,14859.0,"n26",141],
  [2026,"national","111001",[21],"Kangema - Gacharage Road",4314.0,4382.0,"n26",142],
  [2026,"national","119201",[4,5],"Garsen - Witu - Lamu Road(C112)",10180.0,10865.0,"n26",142],
  [2026,"national","120001",[1],"Changamwe- Magongo - Kwa Jomvu (A109L) Road dualling",4765.0,5116.0,"n26",142],
  [2026,"national","120101",[24],"Lomut Bridge",516.0,577.0,"n26",142],
  [2026,"national","134501",[28],"Nyaru - Iten",2220.0,2572.0,"n26",142],
  [2026,"national","159602",[11],"HoAGDP:Isiolo- Kula Mawe",5908.0,9049.0,"n26",142],
  [2026,"national","159603",[7,11],"HOAGDP: Kula Mawe - Modogashe",6057.0,10332.0,"n26",142],
  [2026,"national","159604",[8],"HOAGDP:Wajir- Tarbaj",1424.0,3108.0,"n26",142],
  [2026,"national","159605",[8,9],"HOAGDP:Tarbaj- Kotulo",1812.0,4224.0,"n26",142],
  [2026,"national","159609",[12],"HOAGDP:Upgrading of Adjoining Roads in Meru Town",11.0,60.0,"n26",142],
  [2026,"national","n26-p143-463",[22],"Uplands (C560)",2654.0,2750.0,"n26",143],
  [2026,"national","140601",[25],"Posta (Naibor) – Kisima - Maralal",3011.0,3369.0,"n26",143],
  [2026,"national","141901",[24,26],"Kitale - Morpus",2027.0,4273.0,"n26",143],
  [2026,"national","142301",[22,47],"EXIM: Nairobi Western Bypass",18756.0,19418.0,"n26",143],
  [2026,"national","145901",[5],"Lamu Port Access Road",2801.0,2863.0,"n26",143],
  [2026,"national","156701",[22],"Construction of Mau",2803.0,3541.0,"n26",143],
  [2026,"national","157001",[19],"Construction of Mau Mau Road Lot 3",2401.0,2695.0,"n26",143],
  [2026,"national","152001",[18,21],"Njabini-Kinyona",1859.0,2443.0,"n26",143],
  [2026,"national","n26-p144-486",[28],"Barpello - Tot - Sigor Marich Pass Road Project Lot 1: Moru Barpello - Tot Junction (KM 178+115 - KM 218+375)",1243.0,1693.0,"n26",144],
  [2026,"national","150202",[28],"Construction of Barpello - Tot - Sigor Marich Pass Road Project Lot 2: Tot Junction - Chesogon - Kopasi River",982.0,1854.0,"n26",144],
  [2026,"national","154601",[1],"Construction of Makupa Bridge and Approaches",4163.0,4165.0,"n26",144],
  [2026,"national","153248",[17],"Emergency Restoration of Kambu Bridge",281.0,321.0,"n26",144],
  [2026,"national","163801",[35,42],"Construction of Mamboleo - Miwani - Chemelil - Muhoroni ( Kipsitet) Road Lot 1: Mamboleo Junction (A1) - Miwani",847.0,1805.0,"n26",144],
  [2026,"national","152841",[22],"Improvement of Kenyatta Road and Thika Road Junction",518.0,892.0,"n26",145],
  [2026,"national","152901",[10],"Marsabit - Shegel",1273.0,2249.0,"n26",145],
  [2026,"national","157101",[1],"Floating Bridge Across Likoni Channel /Liwatoni Foot Bridge",1765.0,1883.0,"n26",145],
  [2026,"national","164001",[10],"Shegel - Maikona and Maikoa Spur Roads and Town Roads",1194.0,3140.0,"n26",145],
  [2026,"national","163701",[7,11],"Construction of Garissa-Isiolo(A10) Road to Gravel Standards",3836.0,7173.0,"n26",145],
  [2026,"national","124801",[22,47],"Dualling of Nairobi Eastern Bypass",10712.0,12495.0,"n26",147],
  [2026,"national","125601",[31],"Nyahururu Bypass",541.0,562.0,"n26",147],
  [2026,"national","152858",[10],"Marsabit Town Roads Phase I",634.0,705.0,"n26",148],
  [2026,"national","143801",[34,47],"Construction Of Valley Road/Ngong Road/ Nyerere Road Interchange And Upper Hill/ Haile Selassie Overpass",940.0,1671.0,"n26",148],
  [2026,"national","144001",[45],"Kisii By-Pass Phase",297.0,450.0,"n26",148],
  [2026,"national","144101",[34],"Kajiado Access Roads",438.0,588.0,"n26",148],
  [2026,"national","144501",[33],"Narok Town Roads",509.0,651.0,"n26",148],
  [2026,"national","151601",[43],"Homabay Town",415.0,544.0,"n26",148],
  [2026,"national","153301",[12],"Construction of Meru",628.0,933.0,"n26",148],
  [2026,"national","150701",[22],"Thika Town Roads",706.0,891.0,"n26",148],
  [2026,"national","150601",[34,47],"Ngong Road Foot Bridges",165.0,191.0,"n26",148],
  [2026,"national","152601",[20],"Kirinyaga Town",631.0,769.0,"n26",149],
  [2026,"national","159801",[11],"Isiolo Town Roads",434.0,573.0,"n26",149],
  [2026,"national","165001",[1],"Upgrading to Bitumen Standards of Mombasa Road (DEVKI) - Kinanie Park/ Kinanie Leather Park",711.0,1677.0,"n26",149],
  [2026,"national","133798",[9],"Mandera Town Roads Phase II",386.0,645.0,"n26",150],
  [2026,"national","152853",[8],"Bute Town Roads",413.0,595.0,"n26",150],
  [2026,"national","152854",[9],"Banisa Town roads",343.0,550.0,"n26",150],
  [2026,"national","126397",[8],"Eldas Township",224.0,260.0,"n26",150],
  [2026,"national","164906",[47],"Access to Kibera Housing Project",221.0,356.0,"n26",150],
  [2026,"national","164904",[47],"Access to Mariguini",205.0,247.0,"n26",151],
  [2026,"national","143178",[19],"Othaya Town Roads",416.0,440.0,"n26",151],
  [2026,"national","135467",[7],"Sankuri- Bulla -",285.0,341.0,"n26",151],
  [2026,"national","164903",[47],"Access to Ruai",197.0,201.0,"n26",151]
].map(([year,level,id,codes,label,opening,closing,source,page]) => ({year,level,id,codes,label,opening,closing,source,page}));
const traceYears = Array.from({length:15}, (_, i) => 2012+i);
const traceFormat = amount => amount == null ? "—" : fmt(amount, 2);
const traceFY = end => (end-1)+"/"+String(end).slice(-2);
const traceLink = (source, page) => traceSources[source]+"#page="+page;
const traceAmount = record => record.closing-(record.opening ?? 0);
const traceSum = records => records.reduce((total, record) => total+traceAmount(record), 0);

function tracingRegions() {
  if (investment.grouping === "province") {
    return Object.fromEntries(Object.entries(investmentRegions("province")).map(([name, districts]) =>
      [name, districts.flatMap(district => district.counties)]));
  }
  if (investment.grouping === "historical") {
    return {...politicalGroups, Nairobi:[47]};
  }
  return {...blocs, Nairobi:[47]};
}
function containsProject(codes, record) {
  return record.codes.length > 0 && record.codes.every(code => codes.includes(code));
}
function spendingByRegion(year, regions) {
  const records = traceRecords.filter(row => row.year === year);
  return Object.entries(regions).map(([region, codes]) => {
    const matches = records.filter(row => containsProject(codes, row));
    const national = matches.filter(row => row.level === "national");
    const county = matches.filter(row => row.level === "county");
    return [region, national.length ? traceSum(national) : null, county.length ? traceSum(county) : null,
      national.length, county.length];
  });
}
function traceCoverage(year, regions) {
  const records = traceRecords.filter(row => row.year === year && row.level === "national");
  const located = records.filter(row => Object.values(regions).some(codes => containsProject(codes,row)));
  const vote = traceVotes.find(row => row[0] === year);
  const matched = traceSum(records), assigned = traceSum(located);
  return {year, vote, assigned, located:located.length, records:records.length, multi:matched-assigned,
    other:vote ? vote[1]-matched : null, unassigned:vote ? vote[1]-assigned : null,
    percent:vote ? assigned/vote[1]*100 : null};
}
function traceTableRow(values, headerColumn=0) {
  const row = document.createElement("tr");
  values.forEach((value, i) => {
    const cell = document.createElement(i === headerColumn ? "th" : "td");
    if (i === headerColumn) cell.scope = "row";
    cell.append(value);
    row.append(cell);
  });
  return row;
}
function traceCitation(source, page, label) {
  const link = textEl("a",label);
  link.href = traceLink(source,page);
  return link;
}
function traceCounties(record) {
  return record.codes.map(code => byCode.get(String(code).padStart(3,"0")).county).join(", ") || "Several regions, no cost split";
}
function renderTracing() {
  const year = investment.fy;
  const regions = tracingRegions();
  const bloc = investment.grouping === "bloc";
  const comparisons = {...regions};
  if (bloc) comparisons[outsideMountains] = rows.map(row => Number(row.county_code)).filter(code => !blocs[mountName].includes(code));
  const records = traceRecords.filter(row => row.year === year);
  const coverage = traceYears.map(y => traceCoverage(y,regions));
  const current = coverage.find(row => row.year === year);
  $("trace-year").value = String(year);
  $("trace-groups").value = investment.grouping;
  const prefix = "FY "+traceFY(year)+" · ";
  const covEl=$("trace-cov-bar");if(covEl){if(current&&current.vote&&current.vote[1]>0){const vAmt=current.vote[1],aVal=Math.max(0,current.assigned||0),mVal=Math.max(0,current.multi||0),oVal=Math.max(0,current.other||0),bp=Math.min(100,100*aVal/vAmt),cp=Math.min(100-bp,100*mVal/vAmt),op=Math.max(0,100-bp-cp);covEl.innerHTML=`<div class="cov-bar"><span class="cov-seg-bloc" style="width:${bp.toFixed(1)}%"></span><span class="cov-seg-cross" style="width:${cp.toFixed(1)}%"></span><span class="cov-seg-un" style="width:${op.toFixed(1)}%"></span></div><div class="cov-legend"><span><i style="background:var(--teal)"></i>Assigned to regions: KSh ${fmt(aVal/1000,2)}bn (${fmt(bp,1)}%)</span><span><i style="background:#d4a53a"></i>Cross-region corridors: KSh ${fmt(mVal/1000,2)}bn (${fmt(cp,1)}%)</span><span><i style="background:#cfd9d8"></i>Outside selected records: KSh ${fmt(oVal/1000,2)}bn (${fmt(op,1)}%)</span></div>`;}else{covEl.innerHTML="";}}
  $("trace-headline").textContent = current.vote
    ? prefix+"KSh "+fmt(current.assigned/1000,2)+"bn of KSh "+fmt(current.vote[1]/1000,2)+"bn in "+(year<2017?"national Road Transport programme capital spending":"national Roads/Infrastructure development spending")+" can be assigned to regions ("+fmt(current.percent,1)+"%). KSh "+fmt(current.unassigned/1000,2)+"bn still needs a regional allocation."+(current.records?"":" No project-level national observation has been verified for this year.")
    : prefix+"A matching national development vote has yet to be verified for this ledger. "+(records.length ? "The evidence below identifies "+records.length+" expenditure "+(records.length===1?"record.":"records.") : "Regional expenditure is unknown for this year.");
  $("trace-regions").replaceChildren(...spendingByRegion(year,comparisons).map(([name,n,c,nn,nc]) =>
    traceTableRow([name,traceFormat(n),traceFormat(c),String(nn),String(nc)])));
  $("trace-region-note").textContent = bloc
    ? "Economic blocs overlap. A project wholly inside two blocs appears in both. The rest-of-Kenya row counts projects wholly outside the ten Mt. Kenya counties once. Switch to former provinces for mutually exclusive regions."
    : "Each county belongs to one former province. A project spanning two provinces enters the national total under projects without a regional split.";
  $("trace-coverage").replaceChildren(...coverage.map(r => {
    const voteLink = r.vote ? traceCitation(r.vote[2],r.vote[3],traceFormat(r.vote[1])) : "—";
    return traceTableRow([traceFY(r.year),r.year<2017?"Road Transport programme":"Roads / Infrastructure vote",voteLink,traceFormat(r.assigned),
      r.records ? traceFormat(r.multi) : "—",traceFormat(r.other),traceFormat(r.unassigned),
      r.percent == null ? "—" : fmt(r.percent,1)+"%"]);
  }));
  const yearsWithVote = coverage.filter(r => r.year >= 2017 && r.vote), total = yearsWithVote.reduce((sum,r) => sum+r.vote[1],0);
  const assigned = yearsWithVote.reduce((sum,r) => sum+r.assigned,0);
  $("trace-total").textContent = "Across FY "+traceFY(yearsWithVote[0].year)+"–"+traceFY(yearsWithVote.at(-1).year)+", the verified national votes total KSh "+fmt(total/1000,2)+"bn at the prices of those years. The records assign KSh "+fmt(assigned/1000,2)+"bn ("+fmt(assigned/total*100,1)+"%) to regions, leaving KSh "+fmt((total-assigned)/1000,2)+"bn unassigned in this view. FY 2011/12–2015/16 uses the Road Transport programme’s capital expenditure. The five programme totals are shown individually above.";
  const early = coverage.filter(r => r.year <= 2016);
  const earlyTotal = early.reduce((sum,r) => sum+r.vote[1],0);
  const earlyAssigned = early.reduce((sum,r) => sum+r.assigned,0);
  $("trace-total").append(" Of the KSh "+fmt(earlyTotal/1000,2)+"bn recorded for that programme, KSh "+fmt(earlyAssigned/1000,2)+"bn is assigned to regions and KSh "+fmt((earlyTotal-earlyAssigned)/1000,2)+"bn remains unassigned.");
  const countyRecords = records.filter(row => row.level === "county");
  $("trace-county-total").textContent = countyRecords.length
    ? "Across Kenya, "+countyRecords.length+" county expenditure lines document KSh "+fmt(traceSum(countyRecords)/1000,3)+"bn in FY "+traceFY(year)+". The full county road-development total is unknown, so the outstanding county balance cannot be calculated."
    : "This edition has no verified county road expenditure lines for FY "+traceFY(year)+". The county total and its outstanding balance are unknown.";
  $("trace-record-count").textContent = "Inspect "+records.length+" source "+(records.length===1?"record":"records")+" for FY "+traceFY(year);
  $("trace-records").replaceChildren(...records.map(r => traceTableRow([
    r.level==="county"?"County":"National", r.label, traceCounties(r), traceFormat(r.opening),traceFormat(r.closing),
    traceFormat(traceAmount(r)),traceCitation(r.source,r.page,"PDF p. "+r.page)],1)));
  $("trace-regions-csv").onclick = () => downloadCSV("Kenya_Regional_Road_Expenditure_2012-2026.csv",
    ["fiscal_year","geography","region","national_ksh_m","county_ksh_m","national_record_count","county_record_count"],
    traceYears.flatMap(y => spendingByRegion(y,comparisons).map(row => [traceFY(y),investment.grouping,...row])));
  $("trace-coverage-csv").onclick = () => downloadCSV("Kenya_National_Road_Expenditure_Coverage_2012-2026.csv",
    ["fiscal_year","geography","national_account","actual_national_ksh_m","assigned_ksh_m","known_without_regional_split_ksh_m",
      "outside_selected_records_ksh_m","unassigned_ksh_m","assigned_percent","vote_source"],
    coverage.map(r => [traceFY(r.year),investment.grouping,r.year<2017?"Road Transport programme capital":"Roads / Infrastructure development vote",r.vote?.[1],r.assigned,
      r.records?r.multi:null,r.other,r.unassigned,r.percent,r.vote?traceLink(r.vote[2],r.vote[3]):null]));
  $("trace-ledger-csv").onclick = () => downloadCSV("Kenya_Road_Expenditure_Source_Records_2012-2026.csv",
    ["fiscal_year","reporting_level","record_id","description","counties","county_codes","basis","opening_ksh_m",
      "closing_or_annual_ksh_m","amount_for_year_ksh_m","source"],
    traceRecords.map(r => [traceFY(r.year),r.level,r.id,r.label,traceCounties(r),r.codes.join(" "),
      r.opening==null?"Reported annual amount":"Net change in reported cumulative expenditure",r.opening,
      r.closing,traceAmount(r),traceLink(r.source,r.page)]));
}


function sumInvestmentInputs(districts, field) {
  return districts[0][field].map((_, i) => districts.reduce((sum, d) => sum+d[field][i], 0));
}
const nationalRoadSpending = sumInvestmentInputs(investmentDistricts, "expenditure");
function annualInvestment(name, districts) {
  const population = name === outsideMountains
    ? sumInvestmentInputs(investmentRegions("bloc")[mountName],"population").map((v,i) => investmentNationalPopulation[i]-v)
    : sumInvestmentInputs(districts, "population");
  const spending = sumInvestmentInputs(districts, "expenditure");
  return spending.map((actual, i) => {
    const year=1963+i, nationalSpend=nationalRoadSpending[i];
    const k=investment.benchmark === "fixed" ? 0 : investmentCensusYears.findLastIndex(census => census<=year);
    const censusYear=investmentCensusYears[k], regionPopulation=population[k], nationalPopulation=investmentNationalPopulation[k];
    const expected = nationalSpend * regionPopulation / nationalPopulation;
    return {year, actual, nationalSpend, expected, gap:actual-expected,
      censusYear, regionPopulation, nationalPopulation};
  });
}

function investmentPeriods(annual) {
  const specs = investment.period === "regime"
    ? regimePeriods
    : (() => {
        const first = investment.period === "calendar" ? 1960 : 1963, list = [];
        for (let decade = first; decade <= investmentCoverageEnd; decade += 10) {
          const start = Math.max(decade, 1963), end = Math.min(decade+9, investmentCoverageEnd);
          list.push({name: start+"–"+end, start, end});
        }
        return list;
      })();
  return specs.map(({name, start, end}) => {
    const entries = annual.filter(row => row.year >= start && row.year <= end);
    const sum = key => entries.reduce((total, row) => total+row[key], 0);
    const actual = sum("actual"), expected = sum("expected"), gap = actual-expected;
    const years = entries.length;
    return {name, start, end, years, elapsed:end-start+1, actual, expected, gap,
      nationalSpend:sum("nationalSpend"), average:years ? gap/years : null,
      percent:expected ? 100*gap/expected : null,
      observed:entries.map(row => row.year).join(" ")};
  });
}

function renderInvestment() {
  renderTracing();
  $("history-period").value = investment.period;
  $("history-benchmark").value = investment.benchmark;
  const regions = investmentRegions(investment.grouping);
  $("history-groups").value = investment.grouping;
  $("history-region").replaceChildren(...Object.keys(regions).map(name => new Option(name,name)));
  $("history-region").value = investment.region;
  const result = Object.fromEntries(Object.entries(regions).map(([name,districts]) => {
    const annual = annualInvestment(name, districts);
    return [name,{annual,periods:investmentPeriods(annual)}];
  }));
  const {annual, periods} = result[investment.region];
  $("history-detail-title").textContent = investment.region+" · actual and expected spending";
  $("history-districts").textContent = regions[investment.region].map(d => d.name).join(", ")+".";
  renderInvestmentComparison(result, periods);
  const money = amount => fmt(amount/1000000, 2);
  const gapMoney = amount => signed(amount/1000000, 2);
  const allGap = annual.reduce((sum, row) => sum+row.gap, 0);
  const allExpected = annual.reduce((sum, row) => sum+row.expected, 0);
  const direction = allGap >= 0 ? "above" : "below";
  if (investment.period === "regime") {
    $("history-average").textContent = "US$"+money(Math.abs(allGap))+"m "+direction+" ("+signed(100*allGap/allExpected,1)+"%)";
    const obs = periods.filter(row => row.years > 0);
    const swing = obs.map(r => r.name.split(" (")[0]+" "+signed(r.percent,1)+"%").join(" · ");
    $("history-average-note").textContent = "Cumulative 1963–2011 gap vs. population share for "+investment.region+
      " (constant 2000 US$). Presidential eras: "+swing+".";
    $("history-all-years").textContent = "Because spending swung sharply across presidencies, period totals are more informative than a single multi-decade average. Averaged over 49 observed years: US$"+
      money(Math.abs(allGap)/annual.length)+"m per year "+direction+" expectation.";
  } else {
    const complete = periods.filter(row => row.years === 10);
    const average = complete.reduce((sum, row) => sum+row.gap, 0)/complete.length;
    $("history-average").textContent = "US$"+money(Math.abs(average))+"m "+(average >= 0 ? "above" : "below");
    $("history-average-note").textContent = "For "+investment.region+", the mean covers "+complete.length+
      " complete decades ("+complete[0].start+"–"+complete.at(-1).end+"), in constant 2000 dollars. "+
      complete.filter(row => row.gap>0).length+" of those decades were above the benchmark.";
    $("history-all-years").textContent = "Across all "+annual.length+" observed years (1963–2011), spending averaged US$"+
      money(Math.abs(allGap)/annual.length)+"m per year "+direction+" expectation. The cumulative amount was "+
      fmt(100*Math.abs(allGap)/allExpected,1)+"% "+direction+" the benchmark.";
  }
  const allPercs = Object.values(result).flatMap(g => g.periods.map(p => Math.abs(p.percent ?? 0)));
  const peak = Math.max(100, ...allPercs);
  const pTitle = investment.period==="regime"?"presidential era":investment.period==="calendar"?"calendar decade":"decade";
  if($("history-cross-title")) $("history-cross-title").textContent="All regions by "+pTitle;
  if($("history-all-csv")) $("history-all-csv").textContent="Download all regions by "+pTitle;
  if($("history-decades-csv")) $("history-decades-csv").textContent="Download "+pTitle+"s";
  const chart = $("history-chart"), body = $("history-rows");
  chart.replaceChildren();
  body.replaceChildren();
  for (const row of periods) {
    const label = row.name || (row.start+"–"+row.end);
    const cells = [label,row.years+" / "+row.elapsed];
    if (row.years) {
      cells.push(money(row.nationalSpend),money(row.actual),money(row.expected),
        gapMoney(row.gap),gapMoney(row.average),signed(row.percent)+"%");
      const line = document.createElement("div");
      line.className = "history-bar";
      const track = document.createElement("span"), bar = document.createElement("i");
      track.className = "history-track";
      bar.className = row.gap < 0 ? "below" : "above";
      bar.style.width = (50*Math.abs(row.percent)/peak)+"%";
      track.setAttribute("aria-hidden","true");
      track.append(bar);
      line.append(textEl("span",row.years < row.elapsed ? label+"*" : label),track,textEl("b",signed(row.percent)+"%"));
      chart.append(line);
    } else {
      cells.push("—","—","—","—","—","—");
    }
    const tr = document.createElement("tr");
    const th = textEl("th",cells.shift()); th.scope = "row"; tr.append(th);
    for (const value of cells) tr.append(textEl("td",value));
    body.append(tr);
  }
  const partial = periods.find(row => row.years && row.years < row.elapsed);
  $("history-coverage").textContent = (partial ? "* "+partial.start+"–"+partial.end+" uses "+partial.years+
    " observed years ("+partial.start+"–2011). " : "")+
    "Dashes mark regional estimates without a verified spending breakdown. Missing years contribute to neither the sums nor the averages.";
  const selected = {[investment.region]:result[investment.region]};
  $("history-decades-csv").onclick = () => exportInvestmentPeriods(selected);
  $("history-all-csv").onclick = () => exportInvestmentPeriods(result);
  $("history-years-csv").onclick = () => exportInvestmentYears(selected);
  $("history-all-years-csv").onclick = () => exportInvestmentYears(result);
}
function exportInvestmentYears(result) {
  const records = Object.entries(result).flatMap(([name,group]) => group.annual.map(r =>
    [name,investment.grouping,r.year,investment.benchmark,r.censusYear,r.regionPopulation,r.nationalPopulation,
      r.nationalSpend,r.actual,r.expected,r.gap]));
  downloadCSV("Kenya_Regional_Road_Investment_Annual_2026-12-13.csv",
    ["region","geography","year","benchmark","census_year","regional_population","national_population","kenya_2000_usd",
      "regional_2000_usd","expected_2000_usd","gap_2000_usd"],records);
}
function exportInvestmentPeriods(result) {
  const records=Object.entries(result).flatMap(([name,group]) => group.periods.map(r => [
    name,investment.grouping,investment.benchmark,investment.period,r.start,r.end,r.years,r.elapsed,r.observed,
    ...(r.years ? [r.nationalSpend,r.actual,r.expected,r.gap,r.average,r.percent] : ["","","","","",""])]));
  downloadCSV("Kenya_Regional_Road_Investment_"+(investment.period==="regime"?"Presidential_Eras":"Decades")+"_2026-12-13.csv",
    ["region","geography","benchmark","grouping","start","end","years_observed","years_elapsed","observed_years","kenya_2000_usd",
     "regional_2000_usd","expected_2000_usd","gap_2000_usd","mean_annual_gap_2000_usd","gap_pct_of_expected"], records);
}
function renderInvestmentComparison(result, periods) {
  const head=$("history-cross-head"), body=$("history-cross-rows");
  head.replaceChildren(); body.replaceChildren();
  for (const label of ["Region",...periods.map(p => (p.name||p.start+"–"+p.end)+(p.years && p.years<p.elapsed && investment.period!=="regime"?"*":""))]) {
    const th=textEl("th",label); th.scope="col"; head.append(th);
  }
  for (const [name,group] of Object.entries(result)) {
    const tr=document.createElement("tr"), th=textEl("th",name);
    th.scope="row"; tr.append(th);
    if(name===investment.region) tr.className="history-current";
    for (const period of group.periods) tr.append(textEl("td",period.years?signed(period.percent)+"%":"—"));
    body.append(tr);
  }
  $("history-overlap").textContent=investment.grouping==="bloc"
    ? "Seven counties belong to two blocs (Trans Nzoia, Nandi, Turkana, West Pokot, Samburu, Tana River, Lamu). Historical district splits: 1962 Kericho includes Bomet; 1962 Meru includes Tharaka-Nithi; Nakuru and Laikipia are Rift Valley districts included in the ten-county Mt. Kenya bloc."
    : investment.grouping==="historical"
    ? "Political and historical groupings test coethnic and colonial-era hypotheses directly on matching county footprints (1962 Kericho covers Kericho + Bomet; 1962 Meru covers Meru + Tharaka-Nithi). These groupings overlap and do not sum to the national total."
    : "The eight former provinces partition all 41 historical districts and sum to the Kenya total. Historical district splits: 1962 Kericho includes Bomet; 1962 Meru includes Tharaka-Nithi.";
}
function focusDensity(){
  $("density-title").focus({preventScroll:true});
  $("density-panel").scrollIntoView({block:"start"});
}
function economicResult(name,members,col,base){
  const totals=pool(members);
  const outputShare=100*totals.gcp_2024_ksh_million/base.gcp_2024_ksh_million;
  const actual=totals[col],expected=base[col]*outputShare/100;
  return {name,members,outputBn:totals.gcp_2024_ksh_million/1000,outputShare,actual,
    roadShare:100*actual/base[col],expected,gap:actual-expected,difference:100*(actual-expected)/expected};
}
function signed(v,precision=1){
  return (v>0?"+":v<0?"−":"")+fmt(Math.abs(v),precision);
}
function economicTable(id,caption,results){
  const table=document.createElement("table");
  table.createCaption().textContent=caption;
  table.caption.className="sr";
  const header=table.createTHead().insertRow();
  const otherHeader=economy.benchmark==="all"?"Gap excl. Nairobi (%)":"Gap incl. Nairobi (%)";
  for(const label of ["Area","Counties","GCP (KSh bn)","Output share","Road share","Actual km","Expected km","Gap (km)","Gap (%)",otherHeader]){
    const cell=textEl("th",label);cell.scope="col";header.append(cell);
  }
  const body=table.createTBody();
  for(const r of results){
    const line=body.insertRow();
    const name=textEl("th",r.name);name.scope="row";line.append(name);
    const values=[r.members.length,fmt(r.outputBn,1),fmt(r.outputShare,1)+"%",fmt(r.roadShare,1)+"%",
      fmt(r.actual,1),fmt(r.expected,1),signed(r.gap),displayGap(r.difference),r.other?displayGap(r.other.difference):"—"];
    for(const v of values)line.insertCell().textContent=v;
  }
  $(id).replaceChildren(table);
}
function displayGap(v){
  return signed(v,Math.abs(v)>99.9&&Math.abs(v)<100?2:1)+"%";
}
function economicBars(results){
  const box=$("econ-bars");box.replaceChildren();
  for(const r of results){
    box.append(textEl("h3",r.name));
    for(const [label,value,kind] of [["Economic output",r.outputShare,"output"],["Paved roads",r.roadShare,"roads"]]){
      const row=document.createElement("div");row.className="econ-bar";
      const track=document.createElement("div"),fill=document.createElement("div");
      track.className="bar-track";track.setAttribute("aria-hidden","true");
      fill.className="bar-fill "+kind;fill.style.width=value+"%";track.append(fill);
      row.append(textEl("span",label),track,textEl("b",fmt(value,2)+"%"));box.append(row);
    }
  }
}
function renderEconomy(){
  const col=economy.network+"_paved_km";
  const mountIds=blocs[mountName];
  const mount=rows.filter(r=>mountIds.includes(Number(r.county_code)));
  const rest=rows.filter(r=>!mountIds.includes(Number(r.county_code)));
  const noCapital=pool(rows.filter(r=>r.county_code!=="047"));
  const exclude=economy.benchmark==="outside-capital";
  const base=exclude?noCapital:national;
  function compare(name,members){
    const all=economicResult(name,members,col,national);
    const subset=members.filter(r=>r.county_code!=="047");
    const reduced=subset.length?economicResult(name,subset,col,noCapital):null;
    const selected=exclude?reduced:all;
    return selected&&{...selected,all,reduced,other:exclude?all:reduced};
  }
  const mt=compare(mountName,mount),outside=compare("Rest of Kenya",rest);
  const pair=[mt,outside];
  const ordered=(a,b)=>b.gap-a.gap||a.name.localeCompare(b.name);
  const counties=mount.map(r=>compare(r.county,[r])).sort(ordered);
  const byBloc=economy.groups==="bloc", byHist=economy.groups==="historical";
  $("econ-north-rift").hidden=!((byBloc||byHist) && economy.network==="class_c");
  const memberships=byBloc
    ? Object.fromEntries(Object.entries(blocs).filter(([name])=>name!==mountName))
    : byHist ? politicalGroups : outsideProvinces;
  const poolSource=byHist ? rows : rest;
  const regions=Object.entries(memberships).map(([name,ids])=>
    compare(name,poolSource.filter(r=>ids.includes(Number(r.county_code))))).filter(Boolean);
  if(byBloc){
    const covered=new Set(regions.flatMap(r=>r.members));
    const ungrouped=outside.members.filter(r=>!covered.has(r));
    if(ungrouped.length)regions.push(compare("Nairobi (outside the listed blocs)",ungrouped));
  }
  regions.sort(ordered);
  $("econ-network").value=economy.network;$("econ-groups").value=economy.groups;
  $("econ-benchmark").value=economy.benchmark;
  $("econ-chart-title").textContent=exclude?"Shares across the 46 counties excluding Nairobi":"Share of the national total";
  $("econ-comparison-title").textContent="Mt. Kenya and the other "+outside.members.length+" counties combined";
  economicBars(pair);
  const points=mt.roadShare-mt.outputShare;
  $("econ-headline").textContent=signed(points,2)+" percentage points";
  $("econ-takeaway").textContent="For every 100 km of this paved network, "+fmt(mt.roadShare,2)+" km lie in Mt. Kenya. Its output share would imply "+fmt(mt.outputShare,2)+" km. Across the network that amounts to "+fmt(mt.gap,0)+" additional kilometres, or "+fmt(mt.difference,1)+"% above the output benchmark.";
  const nairobi=byCode.get("047");
  $("econ-sensitivity").textContent="Across the rest of Kenya, "+fmt(outside.roadShare,1)+"% of the paved kilometres sit alongside "+fmt(outside.outputShare,1)+"% of economic output. That amounts to "+fmt(-outside.gap,0)+" km below the benchmark ("+displayGap(outside.difference)+").";
  $("econ-base").textContent="The "+(exclude?"46 counties outside Nairobi":"47 counties")+" produced KSh "+fmt(base.gcp_2024_ksh_million/1000000,2)+" trillion in 2024 and account for "+fmt(base[col],1)+" paved km in this inventory.";
  const city=economicResult("Nairobi",[nairobi],col,national);
  const {all,reduced}=mt;
  $("econ-nairobi-scope").textContent="Nairobi produced KSh "+fmt(city.outputBn/1000,2)+" trillion ("+fmt(city.outputShare,1)+"% of county output). It accounts for "+fmt(city.actual,1)+" of "+fmt(national[col],1)+" paved km ("+fmt(city.roadShare,2)+"%) in this inventory. "+(economy.network==="class_c"?"The rural Class C inventory omits the city’s urban street network.":"The broader mapped inventory includes urban roads.");
  $("econ-nairobi-result").textContent="Removing Nairobi from both totals raises Mt. Kenya’s output share from "+fmt(all.outputShare,2)+"% to "+fmt(reduced.outputShare,2)+"%. Its road share goes from "+fmt(all.roadShare,2)+"% to "+fmt(reduced.roadShare,2)+"%. The same "+fmt(mt.actual,1)+" actual km are compared with "+fmt(all.expected,1)+" km including Nairobi and "+fmt(reduced.expected,1)+" km excluding it. The gap falls from "+fmt(all.gap,1)+" to "+fmt(reduced.gap,1)+" km, a "+fmt(100*(1-reduced.gap/all.gap),1)+"% reduction. Mt. Kenya is "+fmt(reduced.difference,1)+"% above the revised expectation.";
  const crossed=counties.filter(r=>r.all.gap>0&&r.reduced.gap<0);
  const listNames=new Intl.ListFormat("en",{style:"long",type:"conjunction"});
  $("econ-nairobi-flips").textContent=counties.filter(r=>r.reduced.gap>0).length+" of ten Mt. Kenya counties still exceed the benchmark without Nairobi. "+listNames.format(crossed.map(r=>r.name))+" move below it. The other 36 counties together record "+fmt(outside.reduced.actual,1)+" km against "+fmt(outside.reduced.expected,1)+" expected ("+displayGap(outside.reduced.difference)+").";
  const rankedByPercent=[...counties].sort((a,b)=>b.difference-a.difference);
  const below=counties.filter(r=>r.gap<0);
  $("econ-county-note").textContent=counties.filter(r=>r.gap>0).length+" of the ten counties exceed the selected benchmark. "+listNames.format(below.map(r=>r.name+" ("+signed(r.gap)+" km)"))+" "+(below.length===1?"falls":"fall")+" below it. The table orders the counties by their gap in kilometres.";
  const leaders=counties.slice(0,3);
  const leadingGap=leaders.reduce((total,r)=>total+r.gap,0);
  $("econ-concentration").textContent=listNames.format(leaders.map(r=>r.name))+" together account for "+fmt(leadingGap,1)+" km of the bloc’s "+fmt(mt.gap,1)+" km net gap ("+fmt(100*leadingGap/mt.gap,1)+"%). Relative to its own output, "+rankedByPercent[0].name+" is furthest above expectation at "+displayGap(rankedByPercent[0].difference)+".";
  $("econ-region-note").textContent=byBloc?
    "The Regions tab uses these economic blocs. Seven counties belong to two blocs, so adding the rows would count them twice. The combined benchmark above counts each once.":
    byHist?
    "Political and historical groupings compare Former Central Province (5 counties) and Kalenjin-core (6 counties: Baringo, Elgeyo-Marakwet, Nandi, Uasin Gishu, Kericho, Bomet) directly on matching geographies. Groups overlap and do not sum to the national total.":
    "Each of the "+outside.members.length+" counties appears once. Eastern and Rift Valley exclude their Mt. Kenya members. These "+regions.length+" rows sum to the rest-of-Kenya total before rounding.";
  const regionalRates=[...regions].sort((a,b)=>b.difference-a.difference);
  const reading=(subset,direction)=>subset.length?listNames.format(subset.map(r=>r.name+" ("+displayGap(r.difference)+")"))+" "+(subset.length===1?"is":"are")+" "+direction+" the selected benchmark.":"";
  $("econ-region-reading").textContent=[reading(regionalRates.filter(r=>r.gap>0),"above"),reading(regionalRates.filter(r=>r.gap<0),"below")].join(" ").trim();
  const changed=regions.filter(r=>r.reduced&&r.all.gap>0&&r.reduced.gap<0);
  $("econ-region-crossing").textContent=changed.length?listNames.format(changed.map(r=>r.name+" ("+displayGap(r.all.difference)+" to "+displayGap(r.reduced.difference)+")"))+" "+(changed.length===1?"moves":"move")+" from above to below expectation when Nairobi is excluded.":"Every region shown in both benchmarks stays on the same side of its expected road length when Nairobi is excluded.";
  economicTable("econ-summary-table","Mt. Kenya versus the rest of Kenya",pair);
  economicTable("econ-mount-table","Ten Mt. Kenya counties, ranked by the gap in kilometres",counties);
  economicTable("econ-region-table","Regions outside Mt. Kenya, ranked by the gap in kilometres",regions);
  const members=$("econ-members");members.replaceChildren();
  for(const r of regions){
    members.append(textEl("dt",r.name),textEl("dd",r.members.map(m=>m.county).sort().join(", ")));
  }
  $("econ-csv").onclick=()=>{
    const records=[];
    for(const [scope,results] of [["national comparison",pair],["Mt. Kenya county",counties],[economy.groups,regions]]){
      for(const r of results)records.push([economy.network,scope,r.name,r.members.length,
        r.members.map(m=>m.county_code).sort().join(" "),r.outputBn,100*r.outputBn*1000/national.gcp_2024_ksh_million,100*r.actual/national[col],r.actual,r.expected,r.gap,r.difference,
        economy.benchmark,r.outputShare,r.roadShare,r.all.difference,r.reduced?.difference??null]);
    }
    downloadCSV("Kenya_Roads_Economic_Output_Comparison_2026-12-12.csv",
      ["network","group_type","area","counties","county_codes","gcp_2024_ksh_bn","national_output_pct","national_paved_pct","actual_paved_km","expected_paved_km","gap_km","gap_pct_of_expected",
        "benchmark","benchmark_output_share_pct","benchmark_road_share_pct","gap_pct_including_nairobi","gap_pct_excluding_nairobi"],records);
  };
}
function regionMetricKeys(){
  return regional.network==="class_c"?["index","capita","rural_capita","area","share"]:["index","capita","area"];
}
function regionExplorerLink(members){
  const params=new URLSearchParams({network:regional.network,measure:regional.metric,benchmark:"rest",
    counties:members.map(r=>r.county_code).sort().join(","),selected:"1",order:"value.desc"});
  return "#explore?"+params;
}
function blocQuery(){
  const col=regional.network+"_paved_km";
  const memberships=Object.entries(blocs).flatMap(([name,ids])=>
    ids.map(id=>"  ('"+name+"','"+String(id).padStart(3,"0")+"')")).join(",\n");
  const order={index:"service_index",capita:"km_per_10k",area:"km_per_100_km2",share:"paved_pct"}[regional.metric];
  const share=regional.network==="class_c"?",\n       100.0 * SUM("+col+") / SUM(class_c_total_km) AS paved_pct":"";
  return "WITH membership(bloc, county_code) AS (VALUES\n"+memberships+"\n),\n"+
    "national AS (SELECT SUM("+col+") AS km, SUM(population_2025) AS people, SUM(land_km2) AS land FROM counties)\n"+
    "SELECT bloc, COUNT(*) AS counties, SUM("+col+") AS paved_km,\n"+
    "       10000.0 * SUM("+col+") / SUM(population_2025) AS km_per_10k,\n"+
    "       100.0 * SUM("+col+") / SUM(land_km2) AS km_per_100_km2,\n"+
    "       (SUM("+col+") / km) * sqrt((1.0 * people / SUM(population_2025)) * (land / SUM(land_km2))) AS service_index"+share+"\n"+
    "FROM counties JOIN membership USING (county_code) CROSS JOIN national\nGROUP BY bloc ORDER BY "+order+" DESC, bloc;";
}
function renderRegions(){
  const col=regional.network+"_paved_km",metric=measures[regional.metric];
  const rate=r=>metric.calc(r,col);
  const pack=(name,members)=>({name,members,totals:pool(members)});
  const ranked=Object.entries(blocs).map(([name,ids])=>pack(name,rows.filter(r=>ids.includes(Number(r.county_code)))))
    .sort((a,b)=>rate(b.totals)-rate(a.totals)||a.name.localeCompare(b.name));
  const mount=ranked.find(g=>g.name===mountName);
  const peer=ranked.find(g=>g!==mount);
  const rest=pack("Rest of Kenya",rows.filter(r=>!mount.members.includes(r)));
  const strongest=pack("Top 10 individual counties outside Mt. Kenya",[...rest.members].filter(r=>Number.isFinite(rate(r)))
    .sort((a,b)=>rate(b)-rate(a)||a.county_code.localeCompare(b.county_code)).slice(0,10));
  const display=v=>fmt(v,regional.metric==="share"?1:2);
  $("region-network").value=regional.network;
  $("region-metric").replaceChildren(...regionMetricKeys().map(k=>new Option(measures[k].name,k)));
  $("region-metric").value=regional.metric;
  $("region-chart-title").textContent=metric.name;
  $("region-unit").textContent=regional.metric==="index"?"Kenya = 1 · paved kilometres adjusted for population and land area":metric.short;
  const series=[mount,rest,peer,strongest],max=Math.max(...series.map(g=>rate(g.totals)));
  $("region-bars").replaceChildren(...series.map((g,i)=>{
    const row=document.createElement("div"),name=textEl("a",g.name+" · "+g.members.length),track=document.createElement("div"),fill=document.createElement("div");
    name.href=regionExplorerLink(g.members);track.className="bar-track";fill.className="bar-fill bar-"+i;fill.style.width=100*rate(g.totals)/max+"%";
    track.append(fill);row.append(name,textEl("strong",display(rate(g.totals))),track);return row;
  }));
  $("region-finding").textContent="Mt. Kenya has "+fmt(rate(mount.totals)/rate(rest.totals))+"× the rate in the other 37 counties and "+
    fmt(rate(mount.totals)/rate(peer.totals))+"× the rate in "+peer.name+", the highest-ranked other bloc on this measure.";
  $("memberships").replaceChildren(...[mount,peer,strongest].map((g,i)=>{
    const d=document.createElement("details"),label=[mountName,"Strongest other bloc · "+peer.name,"Top 10 outside Mt. Kenya"][i];
    d.append(textEl("summary",label),textEl("p",g.members.map(r=>r.county).sort().join(", ")+"."));
    return d;
  }));
  const keys=["capita","area","index"];if(regional.network==="class_c")keys.push("share");
  $("bloc-share").hidden=regional.network!=="class_c";
  $("bloc-rows").replaceChildren(...ranked.map(g=>{
    const tr=document.createElement("tr"),td=document.createElement("td"),link=textEl("a",g.name);
    link.href=regionExplorerLink(g.members);td.append(link);tr.append(td,textEl("td",g.members.length),textEl("td",fmt(g.totals[col],1)));
    for(const k of keys)tr.append(textEl("td",fmt(measures[k].calc(g.totals,col),k==="share"?1:2)));
    return tr;
  }));
  $("bloc-query").href="#query?"+new URLSearchParams({sql:blocQuery()});
  const note=regional.network==="class_c"?"2025 provisional KeRRA rural Class C inventory. Nairobi records just 0.5 km of rural Class C road.":"January 2023 mapped road network with estimated paved surfaces.";
  $("region-note").textContent=note+" The top ten are selected individually on the chosen measure and then pooled as a same-size comparison. The Lake and North Rift blocs share Nandi and Trans Nzoia. Road supply alone cannot establish household access or explain investment decisions.";
  renderDensity(mount,rest,col);
}
const popDensity = r => r.population_2025 / r.land_km2;
function renderDensity(mount,rest,col){
  const actual=mount.totals[col],outside=rest.totals[col];
  const share=km=>100*km/(km+outside);
  const rankedPeers=mount.members.map(county=>{
    const density=popDensity(county);
    const candidates=rest.members.map(peer=>({peer,distance:Math.abs(Math.log(popDensity(peer)/density))}));
    candidates.sort((a,b)=>a.distance-b.distance || a.peer.county_code.localeCompare(b.peer.county_code));
    return {county,density,peers:candidates.map(c=>c.peer)};
  }).sort((a,b)=>a.county.county.localeCompare(b.county.county));
  const scenarios=peerCounts.map(count=>{
    const matches=rankedPeers.map(({county,density,peers})=>{
      const closest=peers.slice(0,count), totals=pool(closest);
      return {county,density,closest,peerLand:totals.land_km2,peerKm:totals[col],
        expected:county.land_km2*totals[col]/totals.land_km2};
    });
    const expected=matches.reduce((sum,m)=>sum+m.expected,0);
    return {count,matches,expected,gap:share(actual)-share(expected)};
  });
  const current=scenarios.find(value=>value.count===regional.peers);
  const roadName=regional.network==="class_c"?"paved rural Class C road kilometres in the provisional 2025 inventory":"estimated paved kilometres in the 2023 mapped network";
  $("density-scope").textContent="Share of Kenya’s "+roadName+". The ten Mt. Kenya counties contain "+
    fmt(100*mount.totals.population_2025/national.population_2025,1)+"% of residents on "+fmt(100*mount.totals.land_km2/national.land_km2,1)+"% of national land area.";
  $("density-actual").textContent=fmt(share(actual),1)+"%";
  $("density-expected").textContent=fmt(share(current.expected),1)+"%";
  $("density-gap").textContent=(current.gap>0?"+":"")+current.gap.toFixed(1)+" percentage points";
  const kmGap=actual-current.expected;
  $("density-finding").textContent="Mt. Kenya has "+fmt(actual,0)+" paved km. Counties of similar population density elsewhere imply "+
    fmt(current.expected,0)+" km across the same land area. That leaves "+fmt(Math.abs(kmGap),0)+" km "+
    (kmGap>=0?"above":"below")+" the benchmark ("+fmt(100*Math.abs(kmGap)/current.expected,1)+"% "+(kmGap>=0?"more":"less")+").";
  const gaps=scenarios.map(scenario=>scenario.gap);
  $("density-sensitivity").textContent="With 3, 5 or 7 peers, the gap ranges from "+Math.min(...gaps).toFixed(1)+" to "+Math.max(...gaps).toFixed(1)+" percentage points.";
  $("density-denominator").textContent="Both shares hold the other 37 counties at their observed "+fmt(outside,1)+" km. The observed national total is "+
    fmt(outside+actual,1)+" km. Replacing Mt. Kenya’s observed kilometres with its matched estimate gives a national total of "+
    fmt(outside+current.expected,1)+" km for the expected share. The peer-count range shows sensitivity to the comparison group.";
  $("density-k").value=regional.peers;
  $("density-jump").href="#regions?"+new URLSearchParams({network:regional.network,measure:regional.metric,section:"density",peers:regional.peers});
  $("density-rows").replaceChildren(...current.matches.map(m=>{
    const tr=document.createElement("tr");
    const densities=m.closest.map(popDensity);
    const values=[m.county.county,fmt(m.density,0),fmt(Math.min(...densities),0)+"–"+fmt(Math.max(...densities),0),
      fmt(m.county[col],1),fmt(m.expected,1),m.closest.map(r=>r.county).join(", ")];
    tr.append(...values.map(v=>textEl("td",v)));
    return tr;
  }));
  $("density-csv").onclick=()=>downloadCSV("Kenya_Density_Matched_Road_Comparison_2026-12-12.csv",
    ["county","network","population_2025","land_km2","residents_per_km2","observed_paved_km","expected_paved_km","peer_count","pooled_peer_paved_km","pooled_peer_land_km2","peers"],
    current.matches.map(m=>[m.county.county,regional.network,m.county.population_2025,m.county.land_km2,m.density,m.county[col],m.expected,current.count,m.peerKm,m.peerLand,m.closest.map(r=>r.county).join(", ")]));
}
function selectCounty(id){
  if(s.ids.has(id))s.ids.delete(id);else s.ids.add(id);
  render();syncChoices();track();
}
function setGroup(ids){s.ids=new Set(ids);render();syncChoices();track()}
function svgEl(name,attrs){const e=document.createElementNS(ns,name);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e}
function xy(lon,lat){return [(lon-37.8)*41.5+346,(.4-lat)*41.5+235]}
function drawMap(){
  const project=ring=>ring.map(([lon,lat],i)=>(i?"L":"M")+xy(lon,lat).map(v=>v.toFixed(2)).join(",")).join("")+"Z";
  for(const f of features){
    const r=f.properties, polys=f.geometry.type==="Polygon"?[f.geometry.coordinates]:f.geometry.coordinates;
    const path=svgEl("path",{d:polys.flatMap(poly=>poly.map(project)).join(""),"fill-rule":"evenodd",tabindex:"0",role:"button",class:"county","data-id":r.county_code});
    path.addEventListener("click",()=>selectCounty(r.county_code));
    path.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectCounty(r.county_code)}});
    for(const ev of ["pointerenter","focus"])path.addEventListener(ev,()=>{const t=$("tip");t.textContent=r.county+" · "+number(value(r))+" "+measures[s.metric].short;t.hidden=false});
    for(const ev of ["pointerleave","blur"])path.addEventListener(ev,()=>{$("tip").hidden=true});
    $("paths").append(path);
  }
  for(const [name,x,y] of [["ETHIOPIA",382,28],["UGANDA",66,216],["SOMALIA",562,245],["TANZANIA",179,408],["Indian Ocean",505,423]]){
    const t=svgEl("text",{x,y,class:"neighbour","text-anchor":"middle"});t.textContent=name;$("countries").append(t);
  }
}
function drawZoom(){const v=$("kenya-map");const w=(window.matchMedia("(max-width:700px)").matches?500:690)/zoom,h=472/zoom;v.setAttribute("viewBox",[(690-w)/2,(472-h)/2,w,h].join(" "));$("zoom-in").disabled=zoom>=2;$("zoom-out").disabled=zoom<=1;$("zoom-reset").disabled=zoom===1}
function render(){
  $("network").value=s.network;$("benchmark").value=s.bench;
  const metric=$("metric");metric.replaceChildren();
  for(const [k,m] of Object.entries(measures))if(k!=="share"||s.network==="class_c")metric.add(new Option(m.name,k));
  metric.value=s.metric;$("map-title").textContent=measures[s.metric].name;
  $("map-sub").textContent=s.network==="class_c"?"KeRRA rural Class C inventory · 2025 provisional":"OpenStreetMap network · January 2023 · estimated surface";
  const bounds=cuts();
  for(const p of $("paths").children){const r=byCode.get(p.dataset.id),v=value(r),ok=Number.isFinite(v);p.classList.toggle("no-denom",!ok);p.style.fill=ok?palette[bounds.filter(b=>v>=b).length]:"";p.classList.toggle("picked",s.ids.has(r.county_code));p.setAttribute("aria-pressed",String(s.ids.has(r.county_code)));p.setAttribute("aria-label",ok?r.county+", "+number(v)+" "+measures[s.metric].short:r.county+", no rural population denominator")}
  const legItems=palette.map((c,i)=>{const label=i===0?"< "+bounds[0]:i===bounds.length?"≥ "+bounds[i-1]:bounds[i-1]+"–<"+bounds[i];const el=textEl("span",label);el.style.borderTopColor=c;return el});if(s.metric==="rural_capita"){const nd=textEl("span","No rural pop.");nd.style.borderTopColor="#496a73";legItems.push(nd)}$("legend").replaceChildren(...legItems);
  const focus=s.ids.size?rows.filter(r=>s.ids.has(r.county_code)):rows;
  const rest=rows.filter(r=>!s.ids.has(r.county_code));
  const b=s.bench==="kenya"?national:s.ids.size>0&&rest.length?pool(rest):null;
  const v=value(pool(focus));$("group-name").textContent=groupTitle()+" · "+focus.length+" "+(focus.length===1?"county":"counties");
  $("group-value").textContent=number(v);$("group-unit").textContent=measures[s.metric].short;
  const bn=s.bench==="kenya"?"Kenya":"the other "+rest.length+" counties";
  $("comparison").textContent=!b?"Select between 1 and 46 counties to compare with the rest.":value(b)===0?"The benchmark is zero. A ratio is undefined.":s.ids.size===0?"Select a county or group to compare with Kenya.":fmt(v/value(b))+"× "+bn+" ("+number(value(b))+" "+measures[s.metric].short+").";
  $("pick").firstChild.textContent=s.ids.size?s.ids.size+" selected ":"Choose counties ";$("clear").disabled=!s.ids.size;
  $("search").value=s.find;$("only").checked=s.only;renderTable();
}
function renderTable(){
  visible=rows.filter(r=>keyText(r.county).includes(keyText(s.find))&&(!s.only||s.ids.has(r.county_code)));
  const sortValue={county:r=>r.county,km:r=>r[kmKey()],people:r=>r.population_2025,value};
  visible.sort((a,b)=>{const x=sortValue[s.sort](a),y=sortValue[s.sort](b);return (typeof x==="string"?x.localeCompare(y):(Number.isFinite(x)?x:-1e9)-(Number.isFinite(y)?y:-1e9))*(s.desc?-1:1)||a.county.localeCompare(b.county)});
  $("value-header").textContent=measures[s.metric].short;
  for(const btn of document.querySelectorAll("[data-sort]")){const th=btn.closest("th");if(btn.dataset.sort===s.sort)th.setAttribute("aria-sort",s.desc?"descending":"ascending");else th.removeAttribute("aria-sort")}
  $("table-caption").textContent=visible.length+" of 47 counties · "+(s.network==="class_c"?"Rural Class C network":"Mapped paved network");
  const body=$("rows");body.replaceChildren();
  for(const r of visible){
    const tr=document.createElement("tr"),td=document.createElement("td"),lab=document.createElement("label"),check=document.createElement("input");
    lab.className="rowcounty";check.type="checkbox";check.checked=s.ids.has(r.county_code);tr.classList.toggle("pickedrow",check.checked);
    check.addEventListener("change",()=>{selectCounty(r.county_code);const newCheck=body.querySelector('[data-code="'+r.county_code+'"]');if(newCheck)newCheck.focus({preventScroll:true});else $("only").focus()});
    check.dataset.code=r.county_code;lab.append(check,r.county);td.append(lab);tr.append(td,textEl("td",fmt(r[kmKey()],1)),textEl("td",fmt(r.population_2025,0)),textEl("td",number(value(r))));body.append(tr);
  }
  if(!visible.length){const tr=document.createElement("tr"),td=textEl("td","No counties match these filters.");td.colSpan=4;tr.append(td);body.append(tr)}
  $("csv").disabled=!visible.length;
}
function syncChoices(){
  for(const input of $("choices").querySelectorAll("input"))input.checked=s.ids.has(input.value);
}
function fillChoices(){
  const box=$("choices");box.replaceChildren();const filter=keyText($("county-find").value);
  for(const r of [...rows].sort((a,b)=>a.county.localeCompare(b.county))){
    if(!keyText(r.county).includes(filter))continue;
    const lab=document.createElement("label"),input=document.createElement("input");input.type="checkbox";input.value=r.county_code;input.checked=s.ids.has(input.value);input.addEventListener("change",()=>selectCounty(input.value));lab.append(input,r.county);box.append(lab);
  }
  if(!box.children.length)box.append(textEl("p","No matching counties."));
}
function downloadCSV(filename,cols,records){
  const quote=v=>{let t=v==null?"":String(v);if(typeof v==="string"&&/^[\s]*[=+@\-\t\r]/.test(t))t="'"+t;return '"'+t.replaceAll('"','""')+'"'};
  const csv=[cols,...records].map(r=>r.map(quote).join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");
  a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function stopWorker(){clearTimeout(timeLimit);if(worker)worker.terminate();worker=null;$("run").disabled=false}
function invalidateSQL(){stopWorker();lastSQL=null;$("sql-csv").disabled=true;$("sql-status").textContent="";$("sql-output").replaceChildren(textEl("p","Run a query to see its results."))}
function runQuery(){
  invalidateSQL();if(!s.sql.trim()){ $("sql-status").textContent="Enter a SELECT query first.";return }
  $("run").disabled=true;$("sql-status").textContent="Running query…";
  const error=msg=>{stopWorker();$("sql-status").textContent=msg;$("sql-output").replaceChildren()};
  worker=new Worker("query-worker.js");
  worker.onerror=()=>error("The SQL engine could not start. Reload the page and try again.");
  worker.onmessage=({data})=>{
    if(data.error){error(data.error);return}stopWorker();lastSQL=data;$("sql-csv").disabled=!data.columns.length;
    $("sql-status").textContent=data.truncated?"Showing the first 2,000 rows. Narrow your query to see a smaller result.":data.values.length+" result "+(data.values.length===1?"row.":"rows.");
    const table=document.createElement("table"),head=document.createElement("thead"),tr=document.createElement("tr"),body=document.createElement("tbody");
    for(const c of data.columns)tr.append(textEl("th",c));head.append(tr);
    for(const row of data.values){const line=document.createElement("tr");for(const cell of row)line.append(textEl("td",cell==null?"NULL":String(cell)));body.append(line)}
    table.append(head,body);$("sql-output").replaceChildren(table);
  };
  timeLimit=setTimeout(()=>error("Query stopped after 10 seconds. Add a filter or reduce the size of the join."),10000);
  worker.postMessage({rows,sql:s.sql,columns:Object.keys(schema)});
}
async function share(){
  const url=stateURL();
  try{await navigator.clipboard.writeText(url);clearTimeout(toastTimer);$("toast").textContent="Link copied";$("toast").hidden=false;toastTimer=setTimeout(()=>{$("toast").hidden=true},2200)}
  catch{$("share-url").value=url;$("linkbox").showModal();$("share-url").select()}
}
// KNBS Economic Surveys: development sub-total, millions of current KSh.
const nationalRoadSurveys = {
  2016: "https://www.knbs.or.ke/wp-content/uploads/2023/09/2016-Economic-Survey.pdf#page=225",
  2019: "https://www.knbs.or.ke/wp-content/uploads/2023/09/2019-Economic-Survey.pdf#page=202",
  2022: "https://www.knbs.or.ke/wp-content/uploads/2023/09/2022-Economic-Survey.pdf#page=271",
  2026: "https://www.knbs.or.ke/wp-content/uploads/2026/04/2026-Economic-Survey.pdf#page=311"
};
const nationalFiscalSpending = [
  ["2011/12", 73743.9, 2016, "As reported"],
  ["2012/13", 84493.7, 2016, "As reported"],
  ["2013/14", 64400.4, 2016, "As reported"],
  ["2014/15", 54833.9, 2019, "As reported"],
  ["2015/16", 87786.6, 2019, "As reported"],
  ["2016/17", 113182.5, 2019, "As reported"],
  ["2017/18", 104781.6, 2022, "As reported"],
  ["2018/19", 96661.3, 2022, "As reported"],
  ["2019/20", 149455, 2022, "As reported"],
  ["2020/21", 128597, 2022, "Revised"],
  ["2021/22", 139081.1, 2026, "As reported"],
  ["2022/23", 111021.6, 2026, "As reported"],
  ["2023/24", 66724.8, 2026, "As reported"],
  ["2024/25", 107486, 2026, "As reported"],
  ["2025/26", 97716.7, 2026, "Provisional estimate"]
];
function renderNationalFiscalSpending() {
  for (const [year, amount, edition, status] of nationalFiscalSpending) {
    const row=document.createElement("tr"), heading=textEl("th",year), citation=document.createElement("td");
    heading.scope="row";
    const source=textEl("a",String(edition)); source.href=nationalRoadSurveys[edition]; citation.append(source);
    row.append(heading,textEl("td",fmt(amount,1)),citation,textEl("td",status));
    $("history-national-rows").append(row);
  }
  $("history-national-csv").onclick=()=>downloadCSV("Kenya_National_Road_Development_Fiscal_Years_2026-12-13.csv",
    ["fiscal_year","national_development_current_ksh_million","survey_edition","source_status","source_url"],
    nationalFiscalSpending.map(([year,amount,edition,status])=>[year,amount,edition,status,nationalRoadSurveys[edition]]));
}
function bind(){
  renderNationalFiscalSpending();
  $("trace-year").replaceChildren(...traceYears.slice().reverse().map(y => new Option(traceFY(y),y)));
  $("trace-year").onchange=e=>{investment.fy=Number(e.target.value);investment.trace=true;renderTracing();track()};
  $("trace-groups").onchange=e=>{investment.trace=true;$("history-groups").value=e.target.value;$("history-groups").dispatchEvent(new Event("change"))};
  $("history-region").onchange=e=>{investment.region=e.target.value;renderInvestment();track()};
  $("history-groups").onchange=e=>{
    investment.grouping=e.target.value;
    const names=Object.keys(investmentRegions(investment.grouping));
    if(!names.includes(investment.region)) investment.region=names[0];
    renderInvestment();track();
  };
  $("history-period").onchange=e=>{investment.period=e.target.value;renderInvestment();track()};
  $("history-benchmark").onchange=e=>{investment.benchmark=e.target.value;renderInvestment();track()};
  $("econ-network").onchange=e=>{economy.network=e.target.value;renderEconomy();track()};
  $("econ-groups").onchange=e=>{economy.groups=e.target.value;renderEconomy();track()};
  $("econ-benchmark").onchange=e=>{economy.benchmark=e.target.value;renderEconomy();track()};
  $("density-k").onchange=e=>{regional.peers=Number(e.target.value);regional.section="density";renderRegions();track()};
  $("density-jump").onclick=e=>{if(e.currentTarget.hash===location.hash)focusDensity()};
  $("region-metric").onchange=e=>{regional.metric=e.target.value;renderRegions();track()};
  $("region-network").onchange=e=>{regional.network=e.target.value;if(!regionMetricKeys().includes(regional.metric))regional.metric="index";renderRegions();track()};
  $("network").onchange=e=>{s.network=e.target.value;if(s.metric==="share"&&s.network==="mapped")s.metric="capita";render();track()};
  $("metric").onchange=e=>{s.metric=e.target.value;render();track()};$("benchmark").onchange=e=>{s.bench=e.target.value;render();track()};
  document.querySelectorAll("[data-preset]").forEach(b=>b.onclick=()=>setGroup(groups[b.dataset.preset]));
  $("clear").onclick=()=>setGroup([]);$("pick").onclick=()=>{$("county-find").value="";fillChoices();$("chooser").showModal();$("county-find").focus()};
  $("done").onclick=()=>$("chooser").close();$("county-find").oninput=fillChoices;$("close-link").onclick=()=>$("linkbox").close();
  $("search").oninput=e=>{s.find=e.target.value;renderTable();track()};$("only").onchange=e=>{s.only=e.target.checked;renderTable();track()};
  document.querySelectorAll("[data-sort]").forEach(b=>b.onclick=()=>{s.desc=b.dataset.sort===s.sort?!s.desc:b.dataset.sort!=="county";s.sort=b.dataset.sort;renderTable();track()});
  $("csv").onclick=()=>downloadCSV("Kenya_County_Road_Comparison_2026-12-12.csv",["county","county_code",...nums,"network","measure","measure_value","in_selected_group"],visible.map(r=>[r.county,r.county_code,...nums.map(k=>r[k]),s.network,s.metric,value(r),s.ids.has(r.county_code)?1:0]));
  document.querySelectorAll("[data-share]").forEach(b=>b.onclick=share);
  $("zoom-in").onclick=()=>{zoom=Math.min(2,zoom+.25);drawZoom()};$("zoom-out").onclick=()=>{zoom=Math.max(1,zoom-.25);drawZoom()};$("zoom-reset").onclick=()=>{zoom=1;drawZoom()};
  $("sql").maxLength=16000;$("sql").oninput=e=>{s.sql=e.target.value;invalidateSQL();track()};
  $("sql").onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault();runQuery()}};
  $("example").onchange=e=>{if(!examples[e.target.value])return;s.sql=examples[e.target.value];$("sql").value=s.sql;e.target.value="";invalidateSQL();track()};
  $("run").onclick=runQuery;$("sql-csv").onclick=()=>{if(lastSQL)downloadCSV("Kenya_Road_Query_Results_2026-12-12.csv",lastSQL.columns,lastSQL.values)};
  for(const [k,v] of Object.entries(schema)){const d=document.createElement("div");d.append(textEl("dt",k),textEl("dd",v));$("fields").append(d)}
  for(const m of Object.values(measures))$("method-list").append(textEl("dt",m.name),textEl("dd",m.method));
  window./* hashchange bound at boot */
  window.matchMedia("(max-width:700px)").addEventListener("change",drawZoom);
}

function initEditorialControls(){
  // Mobile masthead menu
  const tog = $("nav-toggle"), nav = $("primary-nav");
  if(tog && nav){
    tog.onclick = () => {
      const open = nav.classList.toggle("open");
      tog.setAttribute("aria-expanded", String(open));
    };
    document.addEventListener("keydown", e => {
      if(e.key === "Escape" && nav.classList.contains("open")){
        nav.classList.remove("open"); tog.setAttribute("aria-expanded","false"); tog.focus();
      }
    });
  }
  const wbSel = $("wb-mobile-select");
  if(wbSel) wbSel.onchange = e => { location.hash = "#" + e.target.value; };
  // History 2-way switch
  document.querySelectorAll("[data-hmode]").forEach(btn => {
    btn.onclick = () => {
      investment.trace = btn.dataset.hmode === "ledger";
      setHistoryMode(btn.dataset.hmode);
      if(dataReady){ renderInvestment(); track(); }
    };
  });
  // Chapter 1: Total vs Rural residents toggle
  const popData = {
    total: {
      sub: "Paved rural Class C km per 10,000 total residents (2025)",
      link: "#regions?network=class_c&measure=capita",
      max: 2.3,
      rows: [
        ["Former Central Province (5)", 2.14, "gold"],
        ["Mt. Kenya and Aberdares (10)", 1.85, "teal"],
        ["Kalenjin-core (6 counties)", 1.78, "teal"],
        ["Rest of Kenya (37 counties)", 0.72, "muted"]
      ],
      note: "Mt. Kenya has <strong>1.85 km per 10,000 residents</strong> vs <strong>0.72</strong> across the other 37 counties (a <strong>2.58×</strong> ratio). Former Central Province alone reaches <strong>2.14</strong>."
    },
    rural: {
      sub: "Paved rural Class C km per 10,000 rural residents (KNBS 2019 rural share)",
      link: "#regions?network=class_c&measure=rural_capita",
      max: 3.8,
      rows: [
        ["Former Central Province (5)", 3.58, "gold"],
        ["Mt. Kenya and Aberdares (10)", 2.80, "teal"],
        ["Kalenjin-core (6 counties)", 2.12, "teal"],
        ["Rest of Kenya (37 counties)", 1.03, "muted"]
      ],
      note: "Restricting the denominator to rural residents widens the gap to <strong>2.72×</strong> (<strong>2.80 vs 1.03</strong> per 10,000 rural residents). Former Central Province reaches <strong>3.58</strong>; Nairobi and Mombasa are 100% urban and excluded."
    }
  };
  function drawPop(mode){
    const d = popData[mode];
    if(!$("ch-pop-bars")) return;
    $("ch-pop-sub").textContent = d.sub;
    $("ch-pop-note").innerHTML = d.note;
    $("ch-pop-link").href = d.link;
    $("ch-pop-bars").innerHTML = d.rows.map(([lbl,val,cls]) =>
      `<div class="ed-bar-row"><div class="ed-bar-lbl"><span>${lbl}</span><strong>${val.toFixed(2)}</strong></div><div class="pos-track"><span class="pos-fill ${cls}" style="width:${(100*val/d.max).toFixed(1)}%"></span></div></div>`
    ).join("");
    document.querySelectorAll("[data-popmode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.popmode === mode)));
  }
  document.querySelectorAll("[data-popmode]").forEach(b => { b.onclick = () => drawPop(b.dataset.popmode); });
  drawPop("total");

  // Chapter 2: Include vs Exclude Nairobi fixed-axis benchmark shift
  const nbiData = {
    outside: {
      expKm: 1689, pct: 70.37, gap: "+510 km (+30.2%)",
      link: "#economy?network=class_c&groups=historical&benchmark=outside-capital",
      note: "With Nairobi excluded, Mt. Kenya produces <strong>32.7%</strong> of county output and holds <strong>42.6%</strong> of paved rural Class C kilometres. Seven of its ten counties still exceed expectation; Kiambu sits within 2 km of expectation (388 vs 390 km), while Murang’a has 390 km against 141 km expected."
    },
    all: {
      expKm: 1226, pct: 51.08, gap: "+973 km (+79.4%)",
      link: "#economy?network=class_c&groups=historical",
      note: "Across all 47 counties including Nairobi, Mt. Kenya produces <strong>23.7%</strong> of county output and holds <strong>42.6%</strong> of paved rural Class C kilometres. Nine of its ten counties exceed expectation; removing Nairobi is the stricter test because the capital holds 27.4% of GDP but only 0.5 km of rural Class C road."
    }
  };
  function drawNbi(mode){
    const d = nbiData[mode];
    if(!$("ch-econ-gap")) return;
    $("ch-econ-gap").textContent = d.gap;
    $("ch-econ-exp-pin").style.left = d.pct + "%";
    $("ch-econ-exp-val").textContent = d.expKm.toLocaleString("en-KE") + " km";
    $("ch-econ-span").style.left = d.pct + "%";
    $("ch-econ-span").style.width = (91.63 - d.pct).toFixed(2) + "%";
    $("ch-econ-note").innerHTML = d.note;
    $("ch-econ-link").href = d.link;
    document.querySelectorAll("[data-nbimode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.nbimode === mode)));
  }
  document.querySelectorAll("[data-nbimode]").forEach(b => { b.onclick = () => drawNbi(b.dataset.nbimode); });
  drawNbi("outside");
}

async function start(){
  initEditorialControls();
  addEventListener("hashchange", page);
  page();
  try{
    const response=await fetch("counties.geojson");if(!response.ok)throw Error();
    features=(await response.json()).features;rows=features.map(f=>f.properties);
    byCode=new Map(rows.map(r=>[r.county_code,r]));if(byCode.size!==47)throw Error();
    national=pool(rows);dataReady=true;drawMap();drawZoom();bind();$("loading").hidden=true;page();
  }catch{
    if(s.tab!=="findings"&&s.tab!=="sources"){$("loading").hidden=false;$("loading").textContent="The county data could not be loaded. Refresh the page to try again.";}
  }
}
start();
