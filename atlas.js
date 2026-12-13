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
const investment = {benchmark:"census",period:"independence",grouping:"bloc",region:mountName};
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
  area:{name:"Paved km per 100 km²",short:"km / 100 km²",method:"Paved kilometres divided by census land area, multiplied by 100.",calc:(r,k)=>100*r[k]/r.land_km2},
  share:{name:"Share of Class C network paved",short:"% paved",method:"Paved rural Class C kilometres divided by total rural Class C kilometres, multiplied by 100.",calc:r=>100*r.class_c_paved_km/r.class_c_total_km},
  index:{name:"Population and land index",short:"× Kenya",method:"Divide paved kilometres by the square root of residents times land area. Divide again by Kenya’s pooled index. Kenya equals 1.",calc:(r,k)=>r[k]/Math.sqrt(r.population_2025*r.land_km2)/(national[k]/Math.sqrt(national.population_2025*national.land_km2))},
  gcp:{name:"Paved km per KSh billion of GCP",short:"km / KSh bn",method:"Paved kilometres divided by 2024 gross county product, expressed in billions of Kenyan shillings.",calc:(r,k)=>1000*r[k]/r.gcp_2024_ksh_million},
  km:{name:"Total paved kilometres",short:"km",method:"Sum of the paved kilometres recorded or estimated for the chosen network.",calc:(r,k)=>r[k]}
};
const schema = {county:"County name",county_code:"Three-digit county code, stored as text",population_2025:"Projected total residents",land_km2:"Census land area in km²",gcp_2024_ksh_million:"Nominal 2024 GCP in KSh millions",class_c_total_km:"All rural Class C kilometres",class_c_paved_km:"Paved rural Class C kilometres",mapped_paved_km:"Estimated paved kilometres in the 2023 mapped network"};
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
const fmt=(v,n=2)=>Number(v).toLocaleString("en-KE",{maximumFractionDigits:n});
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
    investment.benchmark=params.get("benchmark")==="fixed"?"fixed":"census";
    investment.period=params.get("period")==="calendar"?"calendar":"independence";
    investment.grouping=params.get("groups")==="province"?"province":"bloc";
    const regions=investmentRegions(investment.grouping);
    investment.region=Object.hasOwn(regions,params.get("region"))?params.get("region"):Object.keys(regions)[0];
  }
  if(s.tab==="economy"){
    const params=new URLSearchParams(pos<0?"":hash.slice(pos+1));
    economy.network=params.get("network")==="mapped"?"mapped":"class_c";
    economy.groups=params.get("groups")==="bloc"?"bloc":"province";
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
function page(){
  readURL();
  document.querySelectorAll(".view").forEach(v=>{v.hidden=v.id!==s.tab});
  document.querySelectorAll("[data-tab]").forEach(a=>{if(a.dataset.tab===s.tab)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if($("sql").value!==s.sql){$("sql").value=s.sql;invalidateSQL();}
  if(s.tab==="explore")render();
  if(s.tab==="history")renderInvestment();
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
  const groups = Object.fromEntries(Object.entries(blocs).map(([name, codes]) =>
    [name, investmentDistricts.filter(d => d.counties.every(c => codes.includes(c)))]));
  groups.Nairobi = investmentDistricts.filter(d => d.province === "Nairobi");
  groups[outsideMountains] = investmentDistricts.filter(d => !groups[mountName].includes(d));
  return groups;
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
  const first = investment.period === "calendar" ? 1960 : 1963;
  const periods = [];
  for (let decade = first; decade <= investmentCoverageEnd; decade += 10) {
    const start = Math.max(decade, 1963);
    const end = Math.min(decade+9, investmentCoverageEnd);
    const entries = annual.filter(row => row.year >= start && row.year <= end);
    const sum = key => entries.reduce((total, row) => total+row[key], 0);
    const actual = sum("actual"), expected = sum("expected"), gap = actual-expected;
    const years = entries.length;
    periods.push({start, end, years, elapsed:end-start+1, actual, expected, gap,
      nationalSpend:sum("nationalSpend"), average:years ? gap/years : null,
      percent:expected ? 100*gap/expected : null,
      observed:entries.map(row => row.year).join(" ")});
  }
  return periods;
}

function renderInvestment() {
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
  const complete = periods.filter(row => row.years === 10);
  const average = complete.reduce((sum, row) => sum+row.gap, 0)/complete.length;
  const money = amount => fmt(amount/1000000, 2);
  const gapMoney = amount => signed(amount/1000000, 2);
  $("history-average").textContent = "US$"+money(Math.abs(average))+"m "+(average >= 0 ? "above" : "below");
  $("history-average-note").textContent = "For "+investment.region+", the mean covers "+complete.length+
    " complete decades ("+complete[0].start+"–"+complete.at(-1).end+"), in constant 2000 dollars. "+
    complete.filter(row => row.gap>0).length+" of those decades were above the benchmark.";
  const allGap = annual.reduce((sum, row) => sum+row.gap, 0);
  const allExpected = annual.reduce((sum, row) => sum+row.expected, 0);
  const direction = allGap >= 0 ? "above" : "below";
  $("history-all-years").textContent = "Across all "+annual.length+" observed years (1963–2011), spending averaged US$"+
    money(Math.abs(allGap)/annual.length)+"m per year "+direction+" expectation. The cumulative amount was "+
    fmt(100*Math.abs(allGap)/allExpected,1)+"% "+direction+" the benchmark.";
  const peak = Math.max(...periods.map(row => Math.abs(row.percent ?? 0)));
  const chart = $("history-chart"), body = $("history-rows");
  chart.replaceChildren();
  body.replaceChildren();
  for (const row of periods) {
    const label = row.start+"–"+row.end;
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
  downloadCSV("Kenya_Regional_Road_Investment_Decades_2026-12-13.csv",
    ["region","geography","benchmark","grouping","start","end","years_observed","years_elapsed","observed_years","kenya_2000_usd",
     "regional_2000_usd","expected_2000_usd","gap_2000_usd","mean_annual_gap_2000_usd","gap_pct_of_expected"], records);
}
function renderInvestmentComparison(result, periods) {
  const head=$("history-cross-head"), body=$("history-cross-rows");
  head.replaceChildren(); body.replaceChildren();
  for (const label of ["Region",...periods.map(p => p.start+"–"+p.end+(p.years && p.years<p.elapsed?"*":""))]) {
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
    ? "Seven counties belong to two blocs: Trans Nzoia and Nandi, Turkana, West Pokot and Samburu, and Tana River and Lamu. The rest-of-Kenya row counts every county outside Mt. Kenya once, including Nairobi."
    : "The eight former provinces partition all 41 historical districts. Their recorded spending sums to the Kenya total.";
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
  const byBloc=economy.groups==="bloc";
  $("econ-north-rift").hidden=!(byBloc && economy.network==="class_c");
  const memberships=byBloc?Object.fromEntries(Object.entries(blocs).filter(([name])=>name!==mountName)):outsideProvinces;
  const regions=Object.entries(memberships).map(([name,ids])=>
    compare(name,rest.filter(r=>ids.includes(Number(r.county_code))))).filter(Boolean);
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
  return regional.network==="class_c"?["index","capita","area","share"]:["index","capita","area"];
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
  const strongest=pack("Top 10 individual counties outside Mt. Kenya",[...rest.members]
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
  for(const p of $("paths").children){const r=byCode.get(p.dataset.id),v=value(r);p.style.fill=palette[bounds.filter(b=>v>=b).length];p.classList.toggle("picked",s.ids.has(r.county_code));p.setAttribute("aria-pressed",String(s.ids.has(r.county_code)));p.setAttribute("aria-label",r.county+", "+number(v)+" "+measures[s.metric].short)}
  $("legend").replaceChildren(...palette.map((c,i)=>{const label=i===0?"< "+bounds[0]:i===bounds.length?"≥ "+bounds[i-1]:bounds[i-1]+"–<"+bounds[i];const el=textEl("span",label);el.style.borderTopColor=c;return el}));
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
  visible.sort((a,b)=>{const x=sortValue[s.sort](a),y=sortValue[s.sort](b);return (typeof x==="string"?x.localeCompare(y):x-y)*(s.desc?-1:1)||a.county.localeCompare(b.county)});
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
  window.addEventListener("hashchange",page);
  window.matchMedia("(max-width:700px)").addEventListener("change",drawZoom);
}
async function start(){
  try{const response=await fetch("counties.geojson");if(!response.ok)throw Error();features=(await response.json()).features;rows=features.map(f=>f.properties);byCode=new Map(rows.map(r=>[r.county_code,r]));if(byCode.size!==47)throw Error();national=pool(rows);drawMap();drawZoom();bind();$("loading").hidden=true;page()}
  catch{$("loading").hidden=false;$("loading").textContent="The county data could not be loaded. Refresh the page to try again."}
}
start();
