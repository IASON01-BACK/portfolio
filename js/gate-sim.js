/* 인천공항 게이트 배정 3D 애니메이션. tools/build_gate_sim.py가 만든다. */
window.GATE_DATA = {"gates":[{"id":"208","zone":"A","n":0,"d":250,"size":1},{"id":"209","zone":"A","n":1,"d":275,"size":1},{"id":"210","zone":"A","n":2,"d":300,"size":1},{"id":"211","zone":"A","n":3,"d":325,"size":1},{"id":"212","zone":"A","n":4,"d":350,"size":1},{"id":"213","zone":"A","n":5,"d":375,"size":1},{"id":"214","zone":"A","n":6,"d":400,"size":1},{"id":"215","zone":"A","n":7,"d":425,"size":1},{"id":"216","zone":"A","n":8,"d":450,"size":3},{"id":"217","zone":"A","n":9,"d":475,"size":3},{"id":"218","zone":"A","n":10,"d":500,"size":3},{"id":"219","zone":"A","n":11,"d":525,"size":1},{"id":"220","zone":"A","n":12,"d":550,"size":3},{"id":"221","zone":"A","n":13,"d":575,"size":3},{"id":"222","zone":"A","n":14,"d":600,"size":3},{"id":"224","zone":"A","n":15,"d":625,"size":3},{"id":"225","zone":"A","n":16,"d":650,"size":3},{"id":"231","zone":"A","n":17,"d":675,"size":4},{"id":"232","zone":"A","n":18,"d":700,"size":4},{"id":"233","zone":"A","n":19,"d":725,"size":4},{"id":"234","zone":"A","n":20,"d":750,"size":3},{"id":"235","zone":"A","n":21,"d":775,"size":3},{"id":"236","zone":"A","n":22,"d":800,"size":3},{"id":"238","zone":"A","n":23,"d":825,"size":1},{"id":"239","zone":"A","n":24,"d":850,"size":3},{"id":"241","zone":"A","n":25,"d":875,"size":3},{"id":"242","zone":"A","n":26,"d":900,"size":3},{"id":"243","zone":"A","n":27,"d":925,"size":1},{"id":"245","zone":"A","n":28,"d":950,"size":1},{"id":"246","zone":"A","n":29,"d":975,"size":3},{"id":"247","zone":"A","n":30,"d":1000,"size":3},{"id":"248","zone":"A","n":31,"d":1025,"size":3},{"id":"249","zone":"A","n":32,"d":1050,"size":3},{"id":"250","zone":"A","n":33,"d":1075,"size":1},{"id":"251","zone":"B","n":0,"d":250,"size":3},{"id":"252","zone":"B","n":1,"d":275,"size":3},{"id":"253","zone":"B","n":2,"d":300,"size":3},{"id":"254","zone":"B","n":3,"d":325,"size":3},{"id":"255","zone":"B","n":4,"d":350,"size":3},{"id":"256","zone":"B","n":5,"d":375,"size":3},{"id":"257","zone":"B","n":6,"d":400,"size":3},{"id":"258","zone":"B","n":7,"d":425,"size":3},{"id":"260","zone":"B","n":8,"d":450,"size":1},{"id":"261","zone":"B","n":9,"d":475,"size":3},{"id":"263","zone":"B","n":10,"d":500,"size":3},{"id":"264","zone":"B","n":11,"d":525,"size":3},{"id":"265","zone":"B","n":12,"d":550,"size":3},{"id":"266","zone":"B","n":13,"d":575,"size":4},{"id":"267","zone":"B","n":14,"d":600,"size":4},{"id":"268","zone":"B","n":15,"d":625,"size":4},{"id":"275","zone":"B","n":16,"d":650,"size":3},{"id":"276","zone":"B","n":17,"d":675,"size":3},{"id":"277","zone":"B","n":18,"d":700,"size":3},{"id":"278","zone":"B","n":19,"d":725,"size":3},{"id":"279","zone":"B","n":20,"d":750,"size":1},{"id":"280","zone":"B","n":21,"d":775,"size":3},{"id":"281","zone":"B","n":22,"d":800,"size":3},{"id":"282","zone":"B","n":23,"d":825,"size":3},{"id":"283","zone":"B","n":24,"d":850,"size":1},{"id":"284","zone":"B","n":25,"d":875,"size":1},{"id":"285","zone":"B","n":26,"d":900,"size":1},{"id":"286","zone":"B","n":27,"d":925,"size":1},{"id":"287","zone":"B","n":28,"d":950,"size":1},{"id":"288","zone":"B","n":29,"d":975,"size":1},{"id":"289","zone":"B","n":30,"d":1000,"size":1},{"id":"290","zone":"B","n":31,"d":1025,"size":1},{"id":"291","zone":"B","n":32,"d":1050,"size":1}],"jobs":[{"s":360,"e":450,"kind":"departure","end":"D","size":1,"arr":0,"dep":119,"fl":"KE2189","id":"I0419","ac":"에어버스 A220","obs":"214"},{"s":360,"e":450,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ345","id":"I0420","ac":"보잉 737","obs":"210"},{"s":365,"e":425,"kind":"arrival","end":"A","size":4,"arr":348,"dep":0,"fl":"OZ223","id":"I0421","ac":"에어버스 A380","obs":"268"},{"s":365,"e":455,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"OZ701","id":"I0422","ac":"에어버스 A330","obs":"261"},{"s":370,"e":460,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ231","id":"I0423","ac":"보잉 737","obs":"212"},{"s":375,"e":435,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE146","id":"I0424","ac":"보잉 737","obs":"250"},{"s":380,"e":470,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE621","id":"I0425","ac":"보잉 777","obs":"222"},{"s":380,"e":470,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"KE841","id":"I0426","ac":"보잉 737","obs":"217"},{"s":380,"e":470,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"OZ521","id":"I0427","ac":"에어버스 A350","obs":"276"},{"s":380,"e":440,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"OZ746","id":"I0428","ac":"에어버스 A321","obs":"291"},{"s":385,"e":475,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ735","id":"I0429","ac":"보잉 737","obs":"208"},{"s":390,"e":480,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE133","id":"I0430","ac":"에어버스 A330","obs":"249"},{"s":390,"e":480,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE441","id":"I0431","ac":"에어버스 A321","obs":"245"},{"s":390,"e":450,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE602","id":"I0432","ac":"보잉 787","obs":"267"},{"s":390,"e":540,"kind":"turnaround","end":"D","size":3,"arr":255,"dep":255,"fl":"OZ602/OZ361","id":"I0433","ac":"보잉 777","obs":"252"},{"s":395,"e":485,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE2001","id":"I0434","ac":"에어버스 A330","obs":"255"},{"s":395,"e":485,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE831","id":"I0435","ac":"보잉 737","obs":"231"},{"s":395,"e":535,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ354/OZ327","id":"I0436","ac":"에어버스 A321","obs":"280"},{"s":400,"e":490,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE127","id":"I0437","ac":"에어버스 A321","obs":"243"},{"s":400,"e":490,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ241","id":"I0438","ac":"보잉 737","obs":"220"},{"s":400,"e":510,"kind":"turnaround","end":"D","size":3,"arr":264,"dep":264,"fl":"OZ752/OZ222","id":"I0439","ac":"에어버스 A350","obs":"275"},{"s":400,"e":490,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"RS705","id":"I0440","ac":"에어버스 A321","obs":"285"},{"s":405,"e":495,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE851","id":"I0441","ac":"에어버스 A321","obs":"235"},{"s":410,"e":500,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE1403","id":"I0442","ac":"보잉 737","obs":"234"},{"s":410,"e":470,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE476","id":"I0443","ac":"보잉 777","obs":"218"},{"s":410,"e":500,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ301","id":"I0444","ac":"보잉 737","obs":"215"},{"s":410,"e":500,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ331","id":"I0445","ac":"에어버스 A321","obs":"260"},{"s":410,"e":550,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ740/OZ122","id":"I0446","ac":"에어버스 A321","obs":"279"},{"s":415,"e":475,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE652","id":"I0447","ac":"보잉 777","obs":"236"},{"s":415,"e":505,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE881","id":"I0448","ac":"보잉 787","obs":"224"},{"s":415,"e":505,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ357","id":"I0449","ac":"보잉 737","obs":"213"},{"s":415,"e":505,"kind":"departure","end":"D","size":4,"arr":0,"dep":348,"fl":"OZ102","id":"I0450","ac":"에어버스 A380","obs":"266"},{"s":420,"e":530,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE428/KE867","id":"I0451","ac":"에어버스 A330","obs":"239"},{"s":420,"e":580,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"KE690/KE2197","id":"I0452","ac":"에어버스 A321","obs":"251"},{"s":420,"e":555,"kind":"turnaround","end":"D","size":3,"arr":255,"dep":255,"fl":"OZ372/OZ729","id":"I0453","ac":"보잉 777","obs":"257"},{"s":420,"e":480,"kind":"arrival","end":"A","size":3,"arr":264,"dep":0,"fl":"OZ762","id":"I0454","ac":"에어버스 A350","obs":"282"},{"s":425,"e":515,"kind":"departure","end":"D","size":3,"arr":0,"dep":255,"fl":"OZ369","id":"I0455","ac":"보잉 777","obs":"264"},{"s":425,"e":590,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ708/OZ347","id":"I0456","ac":"에어버스 A321","obs":"256"},{"s":425,"e":515,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"OZ748/OZ711","id":"I0457","ac":"에어버스 A330","obs":"253"},{"s":430,"e":520,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE165","id":"I0458","ac":"에어버스 A330","obs":"246"},{"s":430,"e":520,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE835","id":"I0459","ac":"에어버스 A330","obs":"277"},{"s":430,"e":525,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"RS528/RS741","id":"I0460","ac":"에어버스 A321","obs":"288"},{"s":435,"e":525,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE033","id":"I0461","ac":"보잉 777","obs":"248"},{"s":435,"e":560,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"RS512/RS701","id":"I0462","ac":"에어버스 A321","obs":"284"},{"s":440,"e":500,"kind":"arrival_unpaired","end":"A","size":1,"arr":170,"dep":0,"fl":"OZ736","id":"I0463","ac":"에어버스 A321","obs":"283"},{"s":445,"e":550,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"KE468/KE805","id":"I0464","ac":"보잉 737","obs":"216"},{"s":450,"e":540,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ721","id":"I0465","ac":"에어버스 A321","obs":"286"},{"s":455,"e":545,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE2171","id":"I0466","ac":"에어버스 A321","obs":"263"},{"s":455,"e":545,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE471","id":"I0467","ac":"에어버스 A330","obs":"247"},{"s":455,"e":635,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE678/KE765","id":"I0468","ac":"보잉 787","obs":"258"},{"s":455,"e":545,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ301","id":"I0469","ac":"에어버스 A321","obs":"281"},{"s":455,"e":545,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ303","id":"I0470","ac":"에어버스 A321","obs":"276"},{"s":460,"e":550,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE141","id":"I0471","ac":"에어버스 A321","obs":"238"},{"s":470,"e":560,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE2147","id":"I0472","ac":"에어버스 A321","obs":"219"},{"s":475,"e":565,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE115","id":"I0473","ac":"보잉 737","obs":"250"},{"s":475,"e":560,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE432/KE031","id":"I0474","ac":"보잉 787","obs":"268"},{"s":480,"e":570,"kind":"departure_unpaired","end":"D","size":3,"arr":0,"dep":280,"fl":"KE091","id":"I0475","ac":"보잉 777","obs":"225"},{"s":480,"e":610,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"LJ088/LJ233","id":"I0476","ac":"보잉 737","obs":"210"},{"s":485,"e":575,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"KE077","id":"I0477","ac":"에어버스 A350","obs":"221"},{"s":485,"e":575,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE723","id":"I0478","ac":"보잉 787","obs":"267"},{"s":485,"e":575,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ152","id":"I0479","ac":"에어버스 A321","obs":"260"},{"s":485,"e":575,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ337","id":"I0480","ac":"에어버스 A321","obs":"290"},{"s":490,"e":580,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"BX172","id":"I0481","ac":"에어버스 A321","obs":"287"},{"s":490,"e":550,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE1402","id":"I0482","ac":"보잉 737","obs":"265"},{"s":490,"e":580,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ273","id":"I0483","ac":"보잉 737","obs":"214"},{"s":495,"e":585,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE657","id":"I0484","ac":"에어버스 A330","obs":"217"},{"s":495,"e":585,"kind":"departure_unpaired","end":"D","size":3,"arr":0,"dep":255,"fl":"LJ341","id":"I0485","ac":"보잉 777","obs":"234"},{"s":495,"e":555,"kind":"arrival","end":"A","size":3,"arr":246,"dep":0,"fl":"OZ574","id":"I0486","ac":"에어버스 A330","obs":"261"},{"s":500,"e":610,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"KE620/KE2015","id":"I0487","ac":"에어버스 A321","obs":"254"},{"s":500,"e":555,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"LJ918/LJ361","id":"I0488","ac":"보잉 737","obs":"209"},{"s":505,"e":595,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE913","id":"I0489","ac":"보잉 787","obs":"241"},{"s":510,"e":635,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"GA878/GA879","id":"I0490","ac":"에어버스 A330","obs":"249"},{"s":510,"e":600,"kind":"departure_unpaired","end":"D","size":4,"arr":0,"dep":348,"fl":"KE081","id":"I0491","ac":"에어버스 A380","obs":"232"},{"s":515,"e":605,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE415","id":"I0492","ac":"보잉 777","obs":"218"},{"s":520,"e":610,"kind":"departure","end":"D","size":4,"arr":0,"dep":314,"fl":"KE703","id":"I0493","ac":"보잉 747-8","obs":"231"},{"s":525,"e":615,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"DL158","id":"I0494","ac":"에어버스 A350","obs":"255"},{"s":525,"e":615,"kind":"departure_unpaired","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ174","id":"I0495","ac":"에어버스 A321","obs":"280"},{"s":530,"e":635,"kind":"turnaround","end":"D","size":3,"arr":280,"dep":280,"fl":"KE646/KE035","id":"I0496","ac":"보잉 777","obs":"242"},{"s":535,"e":625,"kind":"departure_unpaired","end":"D","size":3,"arr":0,"dep":280,"fl":"KE093","id":"I0497","ac":"보잉 777","obs":"222"},{"s":535,"e":625,"kind":"departure","end":"D","size":3,"arr":0,"dep":255,"fl":"OZ551","id":"I0498","ac":"보잉 777","obs":"278"},{"s":535,"e":710,"kind":"turnaround","end":"D","size":3,"arr":264,"dep":264,"fl":"OZ742/OZ511","id":"I0499","ac":"에어버스 A350","obs":"253"},{"s":540,"e":620,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"KE1432/KE125","id":"I0500","ac":"보잉 737","obs":"245"},{"s":540,"e":630,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE2021","id":"I0501","ac":"에어버스 A330","obs":"220"},{"s":545,"e":635,"kind":"departure","end":"D","size":1,"arr":0,"dep":119,"fl":"KE2191","id":"I0502","ac":"에어버스 A220","obs":"281"},{"s":545,"e":635,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE741","id":"I0503","ac":"에어버스 A321","obs":"235"},{"s":550,"e":640,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE037","id":"I0504","ac":"보잉 777","obs":"246"},{"s":550,"e":610,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE1404","id":"I0505","ac":"보잉 737","obs":"243"},{"s":555,"e":645,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"OZ363","id":"I0506","ac":"에어버스 A330","obs":"276"},{"s":555,"e":645,"kind":"departure","end":"D","size":3,"arr":0,"dep":255,"fl":"OZ545","id":"I0507","ac":"보잉 777","obs":"264"},{"s":560,"e":650,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"OZ541","id":"I0508","ac":"에어버스 A350","obs":"266"},{"s":565,"e":625,"kind":"arrival_unpaired","end":"A","size":3,"arr":280,"dep":0,"fl":"KE434","id":"I0509","ac":"보잉 787","obs":"239"},{"s":565,"e":655,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE907","id":"I0510","ac":"보잉 777","obs":"248"},{"s":575,"e":705,"kind":"turnaround","end":"D","size":3,"arr":280,"dep":280,"fl":"AF264/AF267","id":"I0511","ac":"보잉 777","obs":"261"},{"s":575,"e":665,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE791","id":"I0512","ac":"보잉 777","obs":"236"},{"s":575,"e":665,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE917","id":"I0513","ac":"보잉 787","obs":"224"},{"s":580,"e":670,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE887","id":"I0514","ac":"에어버스 A330","obs":"252"},{"s":590,"e":680,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE901","id":"I0515","ac":"보잉 777","obs":"233"},{"s":595,"e":655,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE1406","id":"I0516","ac":"에어버스 A321","obs":"263"}],"fixed":[{"s":270,"e":435,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"LJ916/LJ861","id":"I0385","ac":"보잉 737","gate":"216"},{"s":275,"e":335,"kind":"arrival_unpaired","end":"A","size":3,"arr":280,"dep":0,"fl":"KE624","id":"I0387","ac":"보잉 777","gate":"252"},{"s":275,"e":335,"kind":"arrival","end":"A","size":3,"arr":264,"dep":0,"fl":"KE752","id":"I0388","ac":"에어버스 A350","gate":"221"},{"s":280,"e":340,"kind":"arrival_unpaired","end":"A","size":3,"arr":280,"dep":0,"fl":"KE006","id":"I0389","ac":"보잉 777","gate":"251"},{"s":280,"e":340,"kind":"arrival","end":"A","size":4,"arr":314,"dep":0,"fl":"KE012","id":"I0390","ac":"보잉 747-8","gate":"225"},{"s":280,"e":340,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE864","id":"I0391","ac":"에어버스 A321","gate":"250"},{"s":285,"e":390,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ322/OZ132","id":"I0392","ac":"에어버스 A321","gate":"277"},{"s":285,"e":345,"kind":"arrival","end":"A","size":3,"arr":246,"dep":0,"fl":"OZ568","id":"I0393","ac":"에어버스 A330","gate":"257"},{"s":290,"e":350,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE162","id":"I0394","ac":"에어버스 A321","gate":"218"},{"s":290,"e":460,"kind":"turnaround","end":"D","size":3,"arr":255,"dep":255,"fl":"OZ704/OZ601","id":"I0395","ac":"보잉 777","gate":"254"},{"s":295,"e":355,"kind":"arrival","end":"A","size":3,"arr":230,"dep":0,"fl":"AM090","id":"I0396","ac":"보잉 787","gate":"239"},{"s":300,"e":475,"kind":"turnaround","end":"D","size":3,"arr":255,"dep":255,"fl":"LJ734/LJ203","id":"I0397","ac":"보잉 777","gate":"233"},{"s":305,"e":440,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"BX788/BX156","id":"I0398","ac":"에어버스 A321","gate":"283"},{"s":305,"e":395,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE1401","id":"I0399","ac":"에어버스 A321","gate":"246"},{"s":305,"e":365,"kind":"arrival","end":"A","size":3,"arr":246,"dep":0,"fl":"KE658","id":"I0400","ac":"에어버스 A330","gate":"253"},{"s":305,"e":365,"kind":"arrival","end":"A","size":1,"arr":161,"dep":0,"fl":"LJ010","id":"I0401","ac":"보잉 737","gate":"215"},{"s":310,"e":370,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE086","id":"I0402","ac":"보잉 777","gate":"275"},{"s":325,"e":480,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE2012/KE787","id":"I0403","ac":"보잉 787","gate":"242"},{"s":325,"e":385,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE448","id":"I0404","ac":"보잉 787","gate":"256"},{"s":325,"e":415,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"OZ112","id":"I0405","ac":"에어버스 A330","gate":"258"},{"s":325,"e":385,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"OZ324","id":"I0406","ac":"에어버스 A321","gate":"279"},{"s":330,"e":390,"kind":"arrival","end":"A","size":3,"arr":246,"dep":0,"fl":"KE460","id":"I0407","ac":"에어버스 A330","gate":"282"},{"s":335,"e":395,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE644","id":"I0408","ac":"보잉 777","gate":"236"},{"s":335,"e":435,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"LJ092/LJ261","id":"I0409","ac":"보잉 737","gate":"209"},{"s":340,"e":430,"kind":"departure_unpaired","end":"D","size":1,"arr":0,"dep":170,"fl":"BX164","id":"I0410","ac":"에어버스 A321","gate":"289"},{"s":340,"e":400,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE418","id":"I0411","ac":"에어버스 A321","gate":"263"},{"s":345,"e":405,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"OZ356","id":"I0412","ac":"에어버스 A321","gate":"281"},{"s":350,"e":410,"kind":"arrival","end":"A","size":3,"arr":246,"dep":0,"fl":"KE498","id":"I0413","ac":"보잉 787","gate":"241"},{"s":350,"e":450,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"OZ734/OZ731","id":"I0414","ac":"에어버스 A330","gate":"265"},{"s":350,"e":435,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"RS102/RS711","id":"I0415","ac":"에어버스 A321","gate":"287"},{"s":350,"e":440,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"RS723","id":"I0416","ac":"에어버스 A321","gate":"286"},{"s":355,"e":445,"kind":"departure","end":"D","size":1,"arr":0,"dep":161,"fl":"LJ201","id":"I0417","ac":"보잉 737","gate":"211"},{"s":355,"e":415,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"OZ756","id":"I0418","ac":"에어버스 A321","gate":"290"},{"s":600,"e":690,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"BX158","id":"I0517","ac":"에어버스 A321","gate":"289"},{"s":605,"e":745,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"VS208/VS209","id":"I0518","ac":"보잉 787","gate":"277"},{"s":610,"e":700,"kind":"departure","end":"D","size":3,"arr":0,"dep":230,"fl":"AM091","id":"I0519","ac":"보잉 787","gate":"275"},{"s":610,"e":700,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE457","id":"I0520","ac":"에어버스 A321","gate":"238"},{"s":615,"e":675,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"KE656","id":"I0521","ac":"에어버스 A321","gate":"211"},{"s":625,"e":715,"kind":"departure","end":"D","size":3,"arr":0,"dep":280,"fl":"KE925","id":"I0522","ac":"보잉 777","gate":"225"},{"s":630,"e":720,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ1163","id":"I0523","ac":"에어버스 A321","gate":"291"},{"s":650,"e":740,"kind":"departure_unpaired","end":"D","size":1,"arr":0,"dep":170,"fl":"RS811","id":"I0524","ac":"에어버스 A321","gate":"288"},{"s":655,"e":755,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"KE722/KE803","id":"I0525","ac":"보잉 737","gate":"221"},{"s":660,"e":750,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ349","id":"I0526","ac":"에어버스 A321","gate":"260"},{"s":665,"e":755,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE769","id":"I0527","ac":"에어버스 A321","gate":"222"},{"s":670,"e":735,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ131/OZ339","id":"I0528","ac":"에어버스 A321","gate":"280"},{"s":670,"e":760,"kind":"departure","end":"D","size":4,"arr":0,"dep":348,"fl":"OZ202","id":"I0529","ac":"에어버스 A380","gate":"268"},{"s":675,"e":765,"kind":"departure","end":"D","size":3,"arr":0,"dep":246,"fl":"KE963","id":"I0530","ac":"보잉 787","gate":"241"},{"s":675,"e":735,"kind":"turnaround","end":"D","size":1,"arr":161,"dep":161,"fl":"LJ262/LJ263","id":"I0531","ac":"보잉 737","gate":"247"},{"s":675,"e":735,"kind":"arrival","end":"A","size":1,"arr":170,"dep":0,"fl":"RS724","id":"I0532","ac":"에어버스 A321","gate":"285"},{"s":680,"e":780,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE744/KE873","id":"I0533","ac":"에어버스 A330","gate":"234"},{"s":680,"e":770,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"OZ333","id":"I0534","ac":"에어버스 A321","gate":"279"},{"s":685,"e":745,"kind":"arrival","end":"A","size":3,"arr":280,"dep":0,"fl":"KE438","id":"I0535","ac":"보잉 777","gate":"218"},{"s":690,"e":765,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"CI160/CI161","id":"I0536","ac":"에어버스 A330","gate":"251"},{"s":690,"e":780,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE711","id":"I0537","ac":"에어버스 A321","gate":"252"},{"s":690,"e":750,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"OZ107/OZ359","id":"I0538","ac":"에어버스 A330","gate":"255"},{"s":695,"e":780,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"BX155/BX174","id":"I0539","ac":"에어버스 A321","gate":"290"},{"s":695,"e":755,"kind":"arrival","end":"A","size":1,"arr":161,"dep":0,"fl":"LJ862","id":"I0540","ac":"보잉 737","gate":"216"},{"s":695,"e":840,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"OZ115/OZ365","id":"I0541","ac":"에어버스 A321","gate":"264"},{"s":705,"e":785,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE706/KE843","id":"I0542","ac":"에어버스 A330","gate":"235"},{"s":710,"e":770,"kind":"arrival","end":"A","size":1,"arr":161,"dep":0,"fl":"KE1408","id":"I0543","ac":"보잉 737","gate":"243"},{"s":710,"e":800,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"OZ561","id":"I0544","ac":"에어버스 A350","gate":"265"},{"s":715,"e":805,"kind":"departure","end":"D","size":1,"arr":0,"dep":170,"fl":"KE2005","id":"I0545","ac":"에어버스 A321","gate":"245"},{"s":715,"e":830,"kind":"turnaround","end":"D","size":3,"arr":280,"dep":280,"fl":"KE892/KE643","id":"I0546","ac":"보잉 777","gate":"248"},{"s":720,"e":820,"kind":"turnaround","end":"D","size":3,"arr":246,"dep":246,"fl":"KE788/KE695","id":"I0547","ac":"보잉 787","gate":"232"},{"s":725,"e":795,"kind":"turnaround","end":"D","size":1,"arr":170,"dep":170,"fl":"RS712/RS713","id":"I0548","ac":"에어버스 A321","gate":"286"},{"s":730,"e":885,"kind":"turnaround","end":"D","size":1,"arr":119,"dep":119,"fl":"KE2190/KE707","id":"I0549","ac":"에어버스 A220","gate":"278"},{"s":735,"e":825,"kind":"departure","end":"D","size":3,"arr":0,"dep":264,"fl":"OZ581","id":"I0550","ac":"에어버스 A350","gate":"266"}],"assign":{"hard":["280","234","266","222","278","213","251","208","225","232","288","268","231","217","257","224","260","218","214","248","252","212","284","239","264","245","243","215","255","256","247","267","261","219","275","221","220","279","253","276","236","210","263","277","281","235","241","282","258","266","285","238","289","287","283","216","265","213","232","222","211","286","280","217","246","234","278","254","209","208","225","255","268","221","231","224","260","251","264","267","256","212","233","281","214","252","210","276","263","220","261","218","253","258","257","217","254","208"],"practical":["235","280","266","221","278","219","261","208","225","213","288","268","232","218","220","222","210","257","214","247","252","284","285","239","255","248","238","215","251","217","245","267","253","279","275","264","234","260","256","231","276","212","263","277","236","258","282","281","224","266","243","241","289","283","286","216","265","213","221","218","287","211","219","280","246","235","278","254","209","208","225","255","268","261","232","222","214","251","264","267","217","210","233","236","234","252","212","276","231","263","256","257","253","224","220","258","254","208"],"closed4":["238","280","266","276","234","210","257","213","225","214","249","268","288","264","220","231","215","218","219","248","253","235","247","239","255","291","284","260","221","217","250","267","261","282","275","222","236","279","256","232","278","212","263","277","281","258","285","241","224","266","245","246","289","286","283","216","264","214","276","265","238","287","211","243","290","280","234","254","213","210","225","257","268","221","231","222","219","255","267","233","217","215","235","236","281","256","212","278","232","263","218","261","253","220","224","258","254","210"],"buffer30":["235","280","266","222","278","212","251","208","225","232","288","268","214","220","257","231","213","261","284","248","252","210","243","239","218","245","238","219","255","217","247","267","253","260","275","221","224","215","256","276","234","263","264","277","236","279","241","282","258","266","281","285","289","283","211","216","265","212","232","222","286","287","280","220","246","235","278","254","209","208","225","255","268","218","231","221","214","251","267","233","217","210","252","236","213","256","234","276","264","263","261","253","257","224","258","220","254","208"]},"closed":{"hard":[],"practical":[],"closed4":["208","251","209","252"],"buffer30":[]},"labels":{"hard":"Hard (여유 10분)","practical":"Practical (여유 20분)","closed4":"S1 신규 배정 제한","buffer30":"S2 여유 30분"},"story":{"ex":{"job":89,"fl":"OZ541","ac":"에어버스 A350","pax":264,"size":3,"s":560,"e":650,"chosen":"263","dist":500,"walk":6.9,"cost":1822,"hard":"220","alt":"282","alt_dist":825,"alt_walk":11.5,"alt_cost":3036},"status":{"208":{"kind":"size","cap":1},"209":{"kind":"size","cap":1},"210":{"kind":"size","cap":1},"211":{"kind":"size","cap":1},"212":{"kind":"size","cap":1},"213":{"kind":"size","cap":1},"214":{"kind":"size","cap":1},"215":{"kind":"size","cap":1},"216":{"kind":"buffer","gap":0,"fl":"KE432/KE031","s":475,"e":560,"who":["job",55]},"217":{"kind":"overlap","fl":"OZ742/OZ511","s":535,"e":710,"who":["job",80]},"218":{"kind":"overlap","fl":"KE723","s":485,"e":575,"who":["job",59]},"219":{"kind":"size","cap":1},"220":{"kind":"overlap","fl":"KE917","s":575,"e":665,"who":["job",94]},"221":{"kind":"overlap","fl":"KE077","s":485,"e":575,"who":["job",58]},"222":{"kind":"overlap","fl":"DL158","s":525,"e":615,"who":["job",75]},"224":{"kind":"overlap","fl":"KE791","s":575,"e":665,"who":["job",93]},"225":{"kind":"overlap","fl":"KE913","s":505,"e":595,"who":["job",70]},"231":{"kind":"overlap","fl":"OZ545","s":555,"e":645,"who":["job",88]},"232":{"kind":"overlap","fl":"KE703","s":520,"e":610,"who":["job",74]},"233":{"kind":"overlap","fl":"KE2021","s":540,"e":630,"who":["job",82]},"234":{"kind":"overlap","fl":"KE741","s":545,"e":635,"who":["job",84]},"235":{"kind":"overlap","fl":"KE657","s":495,"e":585,"who":["job",65]},"236":{"kind":"overlap","fl":"KE2191","s":545,"e":635,"who":["job",83]},"238":{"kind":"size","cap":1},"239":{"kind":"ok"},"241":{"kind":"buffer","gap":15,"fl":"OZ303","s":455,"e":545,"who":["job",51]},"242":{"kind":"ok"},"243":{"kind":"size","cap":1},"245":{"kind":"size","cap":1},"246":{"kind":"overlap","fl":"LJ273","s":490,"e":580,"who":["job",64]},"247":{"kind":"ok"},"248":{"kind":"ok"},"249":{"kind":"ok"},"250":{"kind":"size","cap":1},"251":{"kind":"overlap","fl":"KE646/KE035","s":530,"e":635,"who":["job",77]},"252":{"kind":"overlap","fl":"KE037","s":550,"e":640,"who":["job",85]},"253":{"kind":"overlap","fl":"AF264/AF267","s":575,"e":705,"who":["job",92]},"254":{"kind":"overlap","fl":"KE901","s":590,"e":680,"who":["job",96]},"255":{"kind":"overlap","fl":"GA878/GA879","s":510,"e":635,"who":["job",71]},"256":{"kind":"overlap","fl":"KE434","s":565,"e":625,"who":["job",90]},"257":{"kind":"overlap","fl":"KE907","s":565,"e":655,"who":["job",91]},"258":{"kind":"overlap","fl":"KE887","s":580,"e":670,"who":["job",95]},"260":{"kind":"size","cap":1},"261":{"kind":"overlap","fl":"KE415","s":515,"e":605,"who":["job",73]},"263":{"kind":"chosen"},"264":{"kind":"overlap","fl":"KE093","s":535,"e":625,"who":["job",78]},"265":{"kind":"overlap","fl":"KE091","s":480,"e":570,"who":["job",56]},"266":{"kind":"overlap","fl":"KE678/KE765","s":455,"e":635,"who":["job",49]},"267":{"kind":"overlap","fl":"OZ551","s":535,"e":625,"who":["job",79]},"268":{"kind":"overlap","fl":"KE081","s":510,"e":600,"who":["job",72]},"275":{"kind":"overlap","fl":"AM091","s":610,"e":700,"who":["fixed",35]},"276":{"kind":"overlap","fl":"OZ363","s":555,"e":645,"who":["job",87]},"277":{"kind":"overlap","fl":"VS208/VS209","s":605,"e":745,"who":["fixed",34]},"278":{"kind":"overlap","fl":"LJ341","s":495,"e":585,"who":["job",66]},"279":{"kind":"size","cap":1},"280":{"kind":"buffer","gap":10,"fl":"KE1402","s":490,"e":550,"who":["job",63]},"281":{"kind":"buffer","gap":15,"fl":"KE2171","s":455,"e":545,"who":["job",47]},"282":{"kind":"ok"},"283":{"kind":"size","cap":1},"284":{"kind":"size","cap":1},"285":{"kind":"size","cap":1},"286":{"kind":"size","cap":1},"287":{"kind":"size","cap":1},"288":{"kind":"size","cap":1},"289":{"kind":"size","cap":1},"290":{"kind":"size","cap":1},"291":{"kind":"size","cap":1}},"near":{"size":["208","209","210","211","212","213","214","215","260"],"overlap":["251","252","253","254","255","256","257","258","217","261"],"buffer":["216"],"closed":[]},"zone":{"hour":11,"hard":{"A":15,"B":85},"prac":{"A":51,"B":49},"jobs":[80,92,93,94,95,96],"moved":[80,93,94,95],"total":1630,"cap":60,"t":645},"lp":{"job":0,"parts":[["235",0.75],["238",0.25]],"final":"235","t":405,"obj":189582.6,"best":197468.6,"nodes":1137},"obs":{"changed":96,"total":98,"t":450},"s1":{"closed":["208","251","209","252"],"moved":[7,20,28,68,69,77,85,97],"visible":[7,20,28],"t":415,"ex":28,"changed":68},"walk":{"hard":538.3,"practical":540.2,"closed4":584.1,"buffer30":541.7,"observed":639.9},"buffer":20,"hard_buffer":10,"n_gates":67,"texts":[{"title":"비행기 한 대가 게이트를 쓰는 시간","body":"OZ541편(에어버스 A350, 승객 264명)은 09:20에 게이트에 들어와 10:50에 떠난다. 이 90분 동안 게이트 하나를 혼자 쓴다. 06~10시에 이렇게 게이트를 쓰는 구간이 98개(비행기 94대) 있고, 모형은 98개 구간의 게이트를 한꺼번에 정한다. 먼저 OZ541편 하나만 따라가 본다."},{"title":"게이트 67곳에 하나씩 넣어 본다","body":"다른 비행기는 최종 배정 자리에 그대로 두고 OZ541편을 게이트마다 넣어 본다. 출국장에서 가까운 20곳은 모두 막혀 있고, 가까운 순서로 263번(500m)이 처음으로 들어갈 수 있는 곳이다. 색은 막힌 이유를 나타낸다."},{"title":"안 되는 이유 ① 크기가 안 맞는다","body":"208·209·210·211·212·213·214·215·260번은 등급 1(소형)까지만 받는 게이트다. OZ541편(에어버스 A350)처럼 등급 3인 비행기는 들어갈 수 없다. 크기가 맞는 게이트에만 세우는 제약식 H3에 걸린 경우다."},{"title":"안 되는 이유 ② 시간이 겹친다","body":"217·251·252·253·254·255·256·257·258·261번은 크기는 맞지만, OZ541편이 머물 09:20~10:50에 다른 비행기가 있다. 예를 들어 251번에는 KE646/KE035편이 08:50~10:35에 서 있다. 한 게이트에는 한 번에 한 대만 세우는 제약식 H2에 걸린 경우다."},{"title":"안 되는 이유 ③ 20분 여유가 없다","body":"216번은 앞 비행기 KE432/KE031편이 09:20에 떠난다. OZ541편이 들어오는 09:20까지 0분뿐이다. 기본 조건(10분)으로도 들어갈 수 없다."},{"title":"그래서 263번으로 간다","body":"막히지 않은 곳 중 가장 가까운 곳이 263번(500m)이다. 승객은 걸어서 약 6.9분, 264명 × 6.9분 = 1,822 승객·분이 든다. 실제 Gurobi는 이렇게 한 대씩 정하지 않고, 98개 구간 모두의 합이 가장 작아지도록 한꺼번에 정한다."},{"title":"구역 쏠림 막기 (실무 조건 P3)","body":"11시 출발 승객이 Hard에서는 A 15% · B 85%로 B구역에 몰려, 한 구역에 60%까지만 허용하는 P3를 넘었다. 이 조건을 넣은 Practical에서는 A 51% · B 49%로 나뉘었다."},{"title":"그냥 풀면 비행기를 나눠 세운다 (LP 완화)","body":"'0 아니면 1' 조건을 빼고 풀면(LP 완화) KE2189편을 235번에 0.75대, 238번에 0.25대 세우는 답이 나온다. 현실에서는 불가능한 답이다. 그래서 Gurobi는 '235번에 둔다 / 안 둔다'처럼 둘로 나눠 다시 푸는 일(분기)을 반복한다. 이번에는 노드 1,137개를 살펴봤고, KE2189편은 235번으로 정해졌다."},{"title":"실제 공항 배정과 비교","body":"처음 자리는 그날 실제로 쓴 게이트다. 최적화 배정으로 바꾸면 98개 구간 중 96개의 게이트가 바뀌고, 이 과제의 거리 가정으로 잰 평균 걷는 거리가 640m에서 540m로 준다. 실제 배정은 이 과제의 시간 가정과 맞지 않는 곳도 있어서 '공항보다 낫다'는 뜻은 아니다."},{"title":"가까운 게이트 4곳 신규 배정 제한 (S1)","body":"208·209·251·252번에는 분석 대상 구간을 새로 배정하지 않는다. 분석 대상 밖의 고정 일정은 유지한다. 움직임은 두 배정안의 차이이며 실제 기체의 강제 이동을 뜻하지 않는다. 06:55에는 3대가 옮겨지고, 예를 들어 KE652편은 250m에서 575m로 멀어진다. 다시 풀면 다른 비행기 자리도 연달아 바뀌어 모두 68개 구간이 다른 게이트를 받는다. 평균 걷는 거리는 540m에서 584m로 는다."},{"title":"직접 돌려 보기","body":"아래에서 시계, 모형(Hard·Practical·S1·S2), 카메라를 바꿔 가며 06시부터 11시 30분까지를 직접 볼 수 있다. 비행기나 게이트를 누르면 상태가 나오고, 아래 지표판은 시계에 맞춰 바뀐다."}]},"pairs":{"hard":[[41,86,25]],"practical":[[41,86,25]],"closed4":[[41,86,25]],"buffer30":[]},"t0":335,"t1":690,"speed":72,"per_person":25};
(function(){
const box=document.getElementById('gate-sim'); if(!box||box.dataset.ready) return; box.dataset.ready='1'; box.classList.add('gs-on');
const D=window.GATE_DATA;
const cv=box.querySelector('canvas'), ctx=cv.getContext('2d');
const $=s=>box.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SANS='"IBM Plex Sans KR","Malgun Gothic","Apple SD Gothic Neo",sans-serif', MONO='"IBM Plex Mono",Consolas,monospace';
// 세계 좌표(m): X = 날개 방향(A는 왼쪽 -, B는 오른쪽 +), Y = 화면 앞(+)·뒤(-), Z = 높이
const W2=16, BR=22, TAXI=150, RWY=265, HALL=230, LEN=1620, STRETCH=1.6;
const SIZE={1:{L:52,S:50,w:10},2:{L:62,S:60,w:11},3:{L:74,S:74,w:12.5},4:{L:86,S:92,w:14}};
const AIR={KE:'#5aa9e6',OZ:'#ef8f6b',LJ:'#9b8cf0',DL:'#3f6fb5',TW:'#f2b134',ZE:'#3fbf9a',BX:'#e46a8e',VJ:'#e05b5b',CI:'#7c8fd6',MU:'#4f9ad9',CZ:'#46a1c7',JL:'#d95757',NH:'#3a6fd0'};
const SKIN=['#ffe0bd','#f6cfa6','#e8b48a','#ffd9c2'], HAIR=['#4a3426','#2c2321','#7a4e2d','#1d1b26','#a86b3c'];
// 단계별 설명의 색: 막힌 이유마다 한 색, 최종 배정은 안내판 노랑
const COL={size:'#8a63d2',overlap:'#e0453a',buffer:'#f08a24',closed:'#d03b3b',ok:'#3fae68',chosen:'#ffc72c'};
const gates={}; D.gates.forEach(g=>{g.side=g.n%2===0?1:-1; g.X=(g.zone==='A'?-1:1)*(HALL+30+(g.d-250)*STRETCH); gates[g.id]=g;});
const byDist=D.gates.slice().sort((a,b)=>a.d-b.d||(a.id<b.id?-1:1));
const PRE={all:{x:0,k:1.55}, hall:{x:0,k:.38}, A:{x:-760,k:.55}, B:{x:760,k:.55}, A2:{x:-1250,k:.5}, B2:{x:1250,k:.5}};
const TOUR=['hall','A','A2','all','B','B2'];
const EMPTY=new Set();
const rng=s=>{let x=Math.sin(s*9301+49297)*233280;return x-Math.floor(x);};
const airColor=fl=>AIR[(fl||'').slice(0,2)]||'#7fb8f0';
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const m=v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1))));return `rgb(${m(r)},${m(g)},${m(b)})`;}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), K=(u,a,b)=>clamp((u-a)/(b-a),0,1);
const clock=t=>{const m=Math.floor(t);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};
const fmt=v=>Math.round(v).toLocaleString('en-US'), fmt1=v=>v.toLocaleString('en-US',{minimumFractionDigits:1,maximumFractionDigits:1});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const glue=s=>s.replace(/(?:[^\s()\[\]{}<>]{1,12}\([^()\s]{1,16}\)[가-힣]{1,5})|(?:[가-힣A-Za-z0-9]{1,10}(?:·[가-힣A-Za-z0-9]{1,10}){1,4})/g,'<span class="nobr">$&</span>');
const flOf=s=>String(s).split('/')[0];
const span=gs=>{const n=gs.map(Number).sort((a,b)=>a-b);return n.length>2&&n[n.length-1]-n[0]===n.length-1?`${n[0]}~${n[n.length-1]}번`:n.join('·')+'번';};
let mode='story', step=0, tau=0, auto=false, visible=!('IntersectionObserver' in window), snap=true, wall=0;
let model=$('.gs-model').value, T=D.t0, playing=false, speed=1, last=0, userPaused=false;
let cam={x:0,k:.5,t:30,y:-20}, freeGoal={...PRE.hall}, camMode='tour', tourAt=0, UI=1;
// 카메라 목표에 기울기(t, 도)와 바라보는 점(y)이 없으면 줌(k)에 맞춘 기본값을 쓴다
const camFull=g=>({x:g.x,k:g.k,t:g.t!=null?g.t:19.6+38*clamp((g.k-.55)/(1.55-.55),0,1),y:g.y!=null?g.y:(g.k<1?-25:40)});
// 비행기와 사람: 배정(모형)마다 한 번만 만든다
function standOf(gid,size,idx){
  const g=gates[gid], L=(SIZE[size]||SIZE[1]).L;
  if(!g) return {x:-LEN-160-(idx%5)*70,y:TAXI+40,side:1,g:null};
  return {x:g.X,y:g.side*(W2+BR+L/2),side:g.side,g};
}
function makePlane(seg,gid,fixed,idx){
  if(!gid) return null;
  const st=standOf(gid,seg.size,idx);
  return {seg,g:st.g,X:st.x,side:st.side,P:SIZE[seg.size]||SIZE[1],stand:{x:st.x,y:st.y},remote:!st.g,
          inArr:['turnaround','arrival','arrival_unpaired'].includes(seg.kind),outDep:seg.end==='D',fixed,col:fixed?'#b7c0c9':airColor(seg.fl),id:idx};
}
function person(seed,t0,walk,X,side,dir,seg,job){
  return {t0,t1:t0+walk,X,side,dir,job,lane:(rng(seed)-.5)*16,skin:SKIN[Math.floor(rng(seed+1)*4)],hair:HAIR[Math.floor(rng(seed+2)*5)],
          body:shade(airColor(seg.fl),.85+rng(seed+3)*.35),bag:dir>0&&rng(seed+4)<.6,ph:rng(seed+5)*6};
}
function crowd(p){
  if(!p||p.remote) return [];
  const s=p.seg, walk=(p.g.d+BR)/D.speed, out=[], nA=Math.round(s.arr/D.per_person), nD=Math.round(s.dep/D.per_person);
  for(let k=0;k<nA;k++) out.push(person(p.id*100+k,s.s+3+k*(10/Math.max(1,nA)),walk,p.X,p.side,-1,s,p.id));
  for(let k=0;k<nD;k++) out.push(person(p.id*100+50+k,s.e-48-walk+k*(24/Math.max(1,nD)),walk,p.X,p.side,1,s,p.id));
  return out;
}
const fleets={};
function fleet(m){
  if(fleets[m]) return fleets[m];
  const a=m==='observed'?D.jobs.map(j=>j.obs):D.assign[m];
  const jobs=D.jobs.map((s,i)=>makePlane(s,a[i],false,i)), fixed=D.fixed.map((s,i)=>makePlane(s,s.gate,true,1000+i));
  const all=jobs.concat(fixed).filter(Boolean);
  return fleets[m]={jobs,fixed,all,people:all.flatMap(crowd)};
}
// 카메라: 앞쪽 위에서 비스듬히 내려다보는 원근 시점
let Cw=0,Ch=0,F=0,C=[0,0,0],Fw=[0,0,0],Up=[0,0,0];
function setCam(){
  const k=cam.k, tx=cam.x, ty=cam.y, tilt=cam.t*Math.PI/180, dist=1190*k;
  C=[tx,ty+dist*Math.cos(tilt),dist*Math.sin(tilt)]; const f=[0,(ty)-C[1],-C[2]]; const n=Math.hypot(...f); Fw=f.map(v=>v/n);
  Up=[0,-Fw[2],Fw[1]]; if(Up[2]<0) Up=Up.map(v=>-v);
  F=Cw*.56;
}
function P(x,y,z){const vx=x-C[0],vy=y-C[1],vz=z-C[2];const d=vy*Fw[1]+vz*Fw[2];const u=vy*Up[1]+vz*Up[2];return [Cw/2+F*vx/d,Ch*.5-F*u/d,d];}
function poly(pts,fill,stroke,lw){ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}}
function quad(x0,y0,x1,y1,z,fill,stroke){poly([P(x0,y0,z),P(x1,y0,z),P(x1,y1,z),P(x0,y1,z)],fill,stroke);}
function boxFace(x0,x1,y,z0,z1,fill,stroke){poly([P(x0,y,z0),P(x1,y,z0),P(x1,y,z1),P(x0,y,z1)],fill,stroke);}
// 장면 그리기
function ground(){
  ctx.fillStyle='#a7d987'; ctx.fillRect(0,0,Cw,Ch);
  const hz=P(cam.x,-9000,0)[1]; if(hz>0){const gr=ctx.createLinearGradient(0,0,0,hz);gr.addColorStop(0,'#bfe4ff');gr.addColorStop(1,'#eef9ff');ctx.fillStyle=gr;ctx.fillRect(0,0,Cw,hz+1);
    ctx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<6;i++){const cx=((i*271+wall*8)%(Cw+240))-120, cy=hz*(.25+.12*(i%3));cloud(cx,cy,18+(i%3)*8);}}
  for(let i=0;i<90;i++){const x=(rng(i)-.5)*3600, y=(rng(i+300)>.5?1:-1)*(RWY+70+rng(i+600)*700);const b=P(x,y,0);if(b[2]<=0) continue;const r=Math.max(.8,F*2.4/b[2]);
    ctx.fillStyle=['#fff6a8','#ffd1e1','#ffffff','#c7e8ff'][i%4];ctx.beginPath();ctx.arc(b[0],b[1],r,0,7);ctx.fill();}
  quad(-LEN-260,-RWY+60,LEN+260,RWY-60,0,'#dfe6ea');
  [[1,'#7f8c97'],[-1,'#7f8c97']].forEach(([s,c])=>{quad(-LEN-700,s*RWY-28,LEN+700,s*RWY+28,0,c);for(let x=-LEN-650;x<LEN+650;x+=120) quad(x,s*RWY-2,x+60,s*RWY+2,0,'rgba(255,255,255,.85)');});
  [1,-1].forEach(s=>{for(let x=-LEN-240;x<LEN+240;x+=60) quad(x,s*TAXI-1.2,x+34,s*TAXI+1.2,0,'#f2c84b');});
  quad(-LEN-300,TAXI+12,-LEN-60,TAXI+120,0,'#d3dbe1');
  for(let i=0;i<18;i++){const x=-LEN+i*190, y=RWY+110+(i%3)*30; tree(x,y,11+(i%3)*3);}
  for(let i=0;i<16;i++){const x=-LEN+80+i*210, y=-RWY-120-(i%2)*40; tree(x,y,9+(i%2)*4);}
}
function cloud(x,y,r){ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.arc(x+r*.9,y+r*.15,r*.75,0,7);ctx.arc(x-r*.9,y+r*.2,r*.7,0,7);ctx.arc(x+r*.2,y-r*.45,r*.7,0,7);ctx.fill();}
function tower(x,y){const b=P(x,y,0),m=P(x,y,70),t=P(x,y,92);const s=F*9/b[2];ctx.fillStyle='rgba(40,70,30,.18)';ctx.beginPath();ctx.ellipse(b[0],b[1],s*1.6,s*.5,0,0,7);ctx.fill();ctx.fillStyle='#e9eef2';round(b[0]-s*.6,m[1],s*1.2,b[1]-m[1],s*.4);ctx.fill();ctx.strokeStyle='#a9b5bf';ctx.lineWidth=1;ctx.stroke();ctx.fillStyle='#7cc4ee';round(t[0]-s*1.4,t[1],s*2.8,m[1]-t[1],s*.8);ctx.fill();ctx.stroke();ctx.fillStyle='#ffffff';round(t[0]-s*1.6,t[1]-s*.5,s*3.2,s*.7,s*.35);ctx.fill();ctx.fillStyle='#ef8f6b';ctx.beginPath();ctx.arc(t[0],t[1]-s*.7,s*.25,0,7);ctx.fill();}
function tree(x,y,r){const b=P(x,y,0),t=P(x,y,r*2.2);const s=Math.max(2,F*r/b[2]);ctx.fillStyle='rgba(40,70,30,.18)';ctx.beginPath();ctx.ellipse(b[0],b[1],s*1.1,s*.45,0,0,7);ctx.fill();ctx.fillStyle='#7b5a3a';ctx.fillRect(b[0]-s*.15,t[1]+s*.5,s*.3,b[1]-t[1]-s*.5);ctx.fillStyle='#5fb35a';ctx.beginPath();ctx.arc(t[0],t[1],s,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.arc(t[0]-s*.3,t[1]-s*.3,s*.35,0,7);ctx.fill();}
function terminalBack(){
  tower(0,-W2-150);
  boxFace(-LEN,LEN,-W2,0,14,'#cfd8de','#9aa7b1');
  boxFace(-HALL,HALL,-W2-40,0,24,'#d8cbb5','#a8977c');
  quad(-HALL,-W2-40,HALL,-W2,24,'#efe4cf','#a8977c');
}
function terminalFloor(){
  quad(-LEN,-W2,LEN,W2,2,'#f5ead6','#c9b896');
  quad(-HALL,-W2,HALL,W2+30,2.2,'#fbf1de','#c9b896');
  [[-LEN,-1],[LEN,1]].forEach(([x])=>{poly([P(x,-W2,0),P(x,W2,0),P(x,W2,2),P(x,-W2,2)],'#e2d3b6');});
  for(let x=-HALL+40;x<HALL;x+=90){planter(x,W2+18);}
  sign(0,W2+22,'출국장');
  ['A','B'].forEach((z,i)=>{const x=(i?1:-1)*(HALL+70);sign(x,0,z+'구역');});
}
function planter(x,y){const b=P(x,y,2);const s=Math.max(1.5,F*4/b[2]);ctx.fillStyle='#c79a6b';ctx.fillRect(b[0]-s,b[1]-s*.6,s*2,s*.9);ctx.fillStyle='#6cbf63';ctx.beginPath();ctx.arc(b[0],b[1]-s*1.1,s*1.05,0,7);ctx.fill();}
function sign(x,y,txt){const b=P(x,y,2),t=P(x,y,20);const s=F/b[2];if(s<.12) return;const fs=Math.max(9,Math.min(18,s*55));ctx.strokeStyle='#5b6670';ctx.lineWidth=Math.max(1,s*3);ctx.beginPath();ctx.moveTo(b[0],b[1]);ctx.lineTo(t[0],t[1]);ctx.stroke();ctx.font=`700 ${fs}px ${SANS}`;const w=ctx.measureText(txt).width+fs*.9;ctx.fillStyle='#212a32';round(t[0]-w/2,t[1]-fs*1.5,w,fs*1.5,fs*.4);ctx.fill();ctx.fillStyle='#ffc72c';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,t[0],t[1]-fs*.72);}
function round(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function terminalFront(){
  ctx.globalAlpha=.55; boxFace(-LEN,LEN,W2,2,6,'#bfe3f7','#8fbfd9'); ctx.globalAlpha=1;
  quad(-LEN,W2-1,LEN,W2+1,6,'#9ccbe6');
}
function bridge(g,closed,quiet){
  const y0=g.side*W2,y1=g.side*(W2+BR),x=g.X;
  const c=closed?'#e7b3ad':'#dfe4e8';
  poly([P(x-3,y0,4),P(x+3,y0,4),P(x+3,y1,4),P(x-3,y1,4)],c,'#9aa7b1');
  boxFace(x-3,x+3,y1,1,4,shade('#c9d0d7',1),'#9aa7b1');
  const lab=P(x,g.side*(W2+BR+4),9); const s=F/lab[2];
  if(!quiet&&(s>(g.side>0?.62:.95)||(closed&&s>.25))){const fs=Math.max(8,Math.min(13,s*30));ctx.font=`600 ${fs}px ${MONO}`;ctx.textAlign='center';ctx.textBaseline='middle';const w=ctx.measureText(g.id).width+6;
    ctx.fillStyle=closed?'#d03b3b':'rgba(33,42,50,.82)';round(lab[0]-w/2,lab[1]-fs*.7,w,fs*1.4,3);ctx.fill();ctx.fillStyle=closed?'#fff':'#ffc72c';ctx.fillText(g.id,lab[0],lab[1]+.5);}
  if(closed){const m=P(x,g.side*(W2+BR*.5),5);const s2=Math.max(4,F*9/m[2]);ctx.strokeStyle='#d03b3b';ctx.lineWidth=Math.max(2,s2*.3);ctx.beginPath();ctx.moveTo(m[0]-s2,m[1]-s2);ctx.lineTo(m[0]+s2,m[1]+s2);ctx.moveTo(m[0]+s2,m[1]-s2);ctx.lineTo(m[0]-s2,m[1]+s2);ctx.stroke();}
}
// 비행기 경로와 모습
function ease(u){return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;}
function lerp(a,b,u){return a+(b-a)*u;}
function path(pts,u){let L=0;const seg=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1],(pts[i][2]||0)-(pts[i-1][2]||0));seg.push(l);L+=l;}
  let d=u*L;for(let i=0;i<seg.length;i++){if(d<=seg[i]||i===seg.length-1){const v=seg[i]?Math.min(1,d/seg[i]):1;const a=pts[i],b=pts[i+1];return [lerp(a[0],b[0],v),lerp(a[1],b[1],v),lerp(a[2]||0,b[2]||0,v),Math.atan2(b[1]-a[1],b[0]-a[0])];}d-=seg[i];}}
function planeState(p,t){
  const s=p.seg, st=p.stand, side=p.side, inH=Math.atan2(-side,0), Ttaxi=side*TAXI, Trwy=side*RWY;
  if(t<s.s-12||t>s.e+12) return null;
  if(t<s.s){ const u=ease((t-(s.s-12))/12);
    if(p.inArr){const dir=side>0?-1:1;const pts=[[dir*(LEN+900),Trwy,90],[dir*(LEN+250),Trwy,0],[dir*(LEN-150),Trwy,0],[dir*(LEN-150),Ttaxi,0],[st.x,Ttaxi,0],[st.x,st.y,0]];const q=path(pts,u);return {x:q[0],y:q[1],z:q[2],h:u>.97?inH:q[3],tug:false};}
    const pts=[[-LEN-180,TAXI+60,0],[-LEN-180,Ttaxi,0],[st.x,Ttaxi,0],[st.x,st.y,0]];const q=path(pts,u);return {x:q[0],y:q[1],z:0,h:u>.97?inH:q[3],tug:true};
  }
  if(t<=s.e) return {x:st.x,y:st.y,z:0,h:inH,tug:false,parked:true};
  const u=(t-s.e)/12;
  if(u<.18){const v=ease(u/.18);return {x:st.x,y:lerp(st.y,Ttaxi,v),z:0,h:inH,tug:true};}
  const v=(u-.18)/.82;
  if(p.outDep){const dir=side>0?1:-1;const pts=[[st.x,Ttaxi,0],[dir*(LEN+120),Ttaxi,0],[dir*(LEN+120),Trwy,0],[-dir*(LEN-300),Trwy,0],[-dir*(LEN+900),Trwy,140]];
    const q=path(pts,v<.45?v*.75/.45:.75+(v-.45)/.55*.25);return {x:q[0],y:q[1],z:q[2],h:q[3],tug:false,fly:q[2]>1};}
  const pts=[[st.x,Ttaxi,0],[-LEN-180,Ttaxi,0],[-LEN-180,TAXI+60,0]];const q=path(pts,v);return {x:q[0],y:q[1],z:0,h:q[3],tug:true};
}
// 최적화가 비행기를 다른 게이트로 옮길 때: 장난감을 집어 옮기듯 포물선으로 들어 옮긴다
function hopState(a,b,t){
  const e=ease(t), A=a.stand, B=b.stand, H=Math.min(150,25+Math.hypot(B.x-A.x,B.y-A.y)*.09), z=4*H*e*(1-e);
  return {x:lerp(A.x,B.x,e),y:lerp(A.y,B.y,e),z,h:lerp(Math.atan2(-a.side,0),Math.atan2(-b.side,0),e),parked:true,fly:z>2};
}
function drawPlane(p,S){
  const al=S.alpha==null?1:S.alpha; if(al<=.01) return;
  const {L,S:span,w}=p.P, c=Math.cos(S.h),s=Math.sin(S.h), z0=S.z+3, col=S.col||p.col;
  const at=(fx,fy,z)=>P(S.x+fx*c-fy*s, S.y+fx*s+fy*c, z);
  if(S.ring){const r=[];for(let a=0;a<20;a++){const t=a/20*Math.PI*2;r.push(at(Math.cos(t)*L*.64,Math.sin(t)*span*.58,0));}
    ctx.globalAlpha=.22;poly(r,S.ring);ctx.globalAlpha=1;poly(r,null,S.ring,2.6);}
  // 그림자
  const sh=[];for(let a=0;a<12;a++){const t=a/12*Math.PI*2;sh.push(at(Math.cos(t)*L*.5,Math.sin(t)*span*.32,0));}
  ctx.globalAlpha=Math.max(.06,.22-S.z*.0012)*al; poly(sh,'#2c3e2a'); ctx.globalAlpha=al;
  const body=[];for(let a=0;a<=16;a++){const t=-Math.PI/2+a/16*Math.PI;body.push(at(L/2-w+Math.cos(t)*w*1.3,Math.sin(t)*w*.5,z0+2));}
  for(let a=0;a<=16;a++){const t=Math.PI/2+a/16*Math.PI;body.push(at(-L/2+w*.8+Math.cos(t)*w*.9,Math.sin(t)*w*.5,z0+2));}
  const wing=[at(L*.08,0,z0),at(-L*.12,span/2,z0),at(-L*.22,span/2,z0),at(-L*.12,0,z0),at(-L*.22,-span/2,z0),at(-L*.12,-span/2,z0)];
  const tail=[at(-L*.40,0,z0+2),at(-L*.48,span*.18,z0+2),at(-L*.52,span*.18,z0+2),at(-L*.50,0,z0+2),at(-L*.52,-span*.18,z0+2),at(-L*.48,-span*.18,z0+2)];
  poly(wing,shade('#eef2f4',.97),'#9aa7b1',1);
  [[span*.22],[-span*.22]].forEach(([yy])=>{const e=at(-L*.02,yy,z0-1.5);const r=Math.max(1.2,F*w*.42/e[2]);ctx.fillStyle='#8592a0';ctx.beginPath();ctx.ellipse(e[0],e[1],r,r*.7,0,0,7);ctx.fill();});
  poly(body,'#fbfcfd','#8e9aa6',1.1);
  const stripe=[];for(let a=0;a<=8;a++){const f=-L*.38+a/8*L*.7;stripe.push(at(f,w*.18,z0+2.2));}for(let a=8;a>=0;a--){const f=-L*.38+a/8*L*.7;stripe.push(at(f,-w*.18,z0+2.2));}
  poly(stripe,col);
  poly(tail,shade(col,1.15),'#8e9aa6',.8);
  const fin=[at(-L*.36,0,z0+2),at(-L*.5,0,z0+2),at(-L*.53,0,z0+13+L*.08),at(-L*.45,0,z0+12+L*.08)];
  poly(fin,col,shade(col,.75),1);
  const nose=at(L/2-w*.6,0,z0+2.6);const r=Math.max(1,F*w*.28/nose[2]);ctx.fillStyle='#35506b';ctx.beginPath();ctx.ellipse(nose[0],nose[1],r*1.3,r*.7,0,0,7);ctx.fill();
  if(F/nose[2]>.45){ctx.fillStyle='#8fb7d8';for(let f=-L*.3;f<L*.32;f+=L*.07){const q=at(f,w*.42,z0+2.4);ctx.fillRect(q[0]-1,q[1]-1,2,2);}}
  if(S.parked&&F/at(0,0,0)[2]>.4){const k=at(-L*.15,span*.36,1);const r3=Math.max(1.5,F*2.6/k[2]);ctx.fillStyle='#f2c84b';round(k[0]-r3,k[1]-r3*.55,r3*2,r3*1.1,r3*.3);ctx.fill();ctx.fillStyle='#8a6d3b';ctx.fillRect(k[0]-r3*.6,k[1]-r3*1.1,r3*1.2,r3*.6);}
  if(S.tug){const g=at(L/2+6*(S.parked?0:1),0,1.5);const r2=Math.max(1.5,F*3/g[2]);ctx.fillStyle='#f2c84b';round(g[0]-r2,g[1]-r2*.6,r2*2,r2*1.2,r2*.3);ctx.fill();}
  ctx.globalAlpha=1;
}
function drawPerson(q,t){
  const u=Math.min(1,Math.max(0,(t-q.t0)/(q.t1-q.t0)));
  const walkLen=Math.abs(q.X)+BR, along=Math.abs(q.X)/walkLen;
  const prog=q.dir>0?u:1-u;
  let x,y;
  if(prog<along){x=Math.sign(q.X)*prog/along*Math.abs(q.X)*1;y=q.lane*.7;} else {x=q.X;y=q.side*(W2+(prog-along)/(1-along)*BR);}
  if(prog<.06){y=lerp(W2+28,q.lane*.7,prog/.06);}
  const b=P(x,y,2.5); const s=Math.min(34,Math.max(4,F*11/b[2]));
  const bob=Math.abs(Math.sin(t*9+q.ph))*s*.12, legs=Math.sin(t*9+q.ph)*s*.16;
  ctx.fillStyle='rgba(30,40,30,.18)';ctx.beginPath();ctx.ellipse(b[0],b[1],s*.42,s*.15,0,0,7);ctx.fill();
  if(s>5){ctx.strokeStyle='#4a4a58';ctx.lineWidth=s*.13;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b[0]-s*.12,b[1]-s*.3);ctx.lineTo(b[0]-s*.12+legs,b[1]-bob*.2);ctx.moveTo(b[0]+s*.12,b[1]-s*.3);ctx.lineTo(b[0]+s*.12-legs,b[1]-bob*.2);ctx.stroke();}
  if(q.bag&&s>6){ctx.fillStyle='#e9a23b';round(b[0]+s*.32,b[1]-s*.55,s*.28,s*.36,s*.06);ctx.fill();}
  ctx.fillStyle=q.body;round(b[0]-s*.3,b[1]-s*.85-bob,s*.6,s*.6,s*.22);ctx.fill();
  const hy=b[1]-s*1.15-bob;ctx.fillStyle=q.skin;ctx.beginPath();ctx.arc(b[0],hy,s*.36,0,7);ctx.fill();
  ctx.fillStyle=q.hair;ctx.beginPath();ctx.arc(b[0],hy-s*.06,s*.37,Math.PI*1.05,Math.PI*1.95);ctx.fill();
  if(s>8){ctx.fillStyle='#2b2b33';ctx.beginPath();ctx.arc(b[0]-s*.12,hy+s*.04,s*.05,0,7);ctx.arc(b[0]+s*.12,hy+s*.04,s*.05,0,7);ctx.fill();}
  if(s>11){ctx.fillStyle='rgba(255,130,140,.55)';ctx.beginPath();ctx.arc(b[0]-s*.22,hy+s*.14,s*.06,0,7);ctx.arc(b[0]+s*.22,hy+s*.14,s*.06,0,7);ctx.fill();}
}
function bubble(x,y,txt,col){ctx.font='700 12px '+SANS;const w=ctx.measureText(txt).width+14;ctx.fillStyle='#fff';round(x-w/2,y-30,w,22,11);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.moveTo(x-5,y-8);ctx.lineTo(x,y-2);ctx.lineTo(x+5,y-8);ctx.fill();ctx.fillStyle='#212a32';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y-19);}
// 단계별 설명용 표시: 게이트 바닥 색, 이름표, 옮김 화살표, 걷는 길
function pad(id,col,a){
  const g=gates[id]; if(!g||!(a>0)) return; const sz=SIZE[g.size]||SIZE[1], w=Math.min(sz.S,72)/2, y0=g.side*(W2+BR+1), y1=g.side*(W2+BR+sz.L+6);
  const pts=[P(g.X-w,y0,.5),P(g.X+w,y0,.5),P(g.X+w,y1,.5),P(g.X-w,y1,.5)];
  ctx.globalAlpha=.5*a; poly(pts,col); ctx.globalAlpha=Math.min(1,a+.15); poly(pts,null,col,2.4); ctx.globalAlpha=1;
}
function gateBox(id,col){
  const g=gates[id]; if(!g) return; const sz=SIZE[g.size]||SIZE[1], w=Math.min(sz.S,72)/2, y0=g.side*(W2+BR+1), y1=g.side*(W2+BR+sz.L+6);
  const pts=[P(g.X-w,y0,1),P(g.X+w,y0,1),P(g.X+w,y1,1),P(g.X-w,y1,1)];
  ctx.save(); ctx.setLineDash([6,4]); poly(pts,null,'rgba(33,42,50,.55)',4.5); poly(pts,null,'#fff',2.2); ctx.restore();
}
let tagRects=[];
function tag(x,y,z,txt,o){
  o=o||{}; const q=P(x,y,z); if(q[2]<=0||q[0]<-30||q[0]>Cw+30||q[1]<-30||q[1]>Ch+30) return;
  const fs=(o.fs||12.5)*UI, h=fs*1.75; ctx.font=`700 ${fs}px ${o.mono?MONO:SANS}`;
  const w=ctx.measureText(txt).width+fs*1.2;
  const X=clamp(q[0]-w/2,4,Cw-4-w), lift=(o.lift==null?12:o.lift)*UI, dn=o.below?1:-1; let Y=o.below?q[1]+lift:q[1]-h-lift;
  for(let k=0;k<8&&tagRects.some(r=>X<r[0]+r[2]+3&&r[0]<X+w+3&&Y<r[1]+r[3]+3&&r[1]<Y+h+3);k++) Y+=dn*(h+4);
  Y=clamp(Y,4,Ch-4-h); tagRects.push([X,Y,w,h]);
  const line=o.line||o.bg||'#212a32';
  if(o.lift!==0){ctx.strokeStyle=line;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(clamp(q[0],X+8,X+w-8),o.below?Y:Y+h);ctx.lineTo(q[0],q[1]);ctx.stroke();ctx.fillStyle=line;ctx.beginPath();ctx.arc(q[0],q[1],2.6,0,7);ctx.fill();}
  ctx.fillStyle=o.bg||'#212a32'; round(X,Y,w,h,h/2.4); ctx.fill(); if(o.line){ctx.strokeStyle=o.line;ctx.lineWidth=2;ctx.stroke();}
  ctx.fillStyle=o.fg||'#ffc72c'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,X+w/2,Y+h/2+.5);
}
function arrow(a,b,u,col,lw,al,arc){
  if(!(u>0)||al===0) return; const A=P(a[0],a[1],a[2]), B=P(b[0],b[1],b[2]); if(A[2]<=0||B[2]<=0) return;
  const mx=(A[0]+B[0])/2, my=Math.min(A[1],B[1])-Math.max(18,Math.hypot(B[0]-A[0],B[1]-A[1])*(arc||.3));
  ctx.save(); ctx.globalAlpha=al==null?1:al;
  const pt=t=>[(1-t)*(1-t)*A[0]+2*(1-t)*t*mx+t*t*B[0],(1-t)*(1-t)*A[1]+2*(1-t)*t*my+t*t*B[1]], end=Math.min(1,u);
  ctx.lineCap='round';
  const w=lw||3; [['rgba(33,42,50,.5)',w+3],[col,w]].forEach(([c,lw])=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();for(let i=0;i<=24;i++){const q=pt(end*i/24);i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.stroke();});
  if(end>=1){const q=pt(1),r=pt(.92),ang=Math.atan2(q[1]-r[1],q[0]-r[0]);ctx.fillStyle=col;ctx.strokeStyle='rgba(33,42,50,.6)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(q[0],q[1]);const hl=6+w*2.3;ctx.lineTo(q[0]-hl*Math.cos(ang-.45),q[1]-hl*Math.sin(ang-.45));ctx.lineTo(q[0]-hl*Math.cos(ang+.45),q[1]-hl*Math.sin(ang+.45));ctx.closePath();ctx.fill();ctx.stroke();}
  ctx.restore();
}
// 승객이 출국장에서 게이트까지 걷는 길 (6단계)
const ST=D.story, EX=ST.ex, NEAR=ST.near, TX=ST.texts, N=TX.length, kindOf=id=>(ST.status[id]||{}).kind||'ok';
const PR=fleet('practical'), exP=PR.jobs[EX.job];
const WALKERS=[...Array(8)].map((_,k)=>({t0:k*.7,t1:k*.7+5,dir:1,lane:(rng(k+71)-.5)*14,skin:SKIN[k%4],hair:HAIR[k%5],body:shade(exP.col,.85+rng(k+3)*.35),bag:rng(k+5)<.6,ph:rng(k+9)*6}));
function walkLine(w){
  const g=gates[w.id], pts=[[0,W2+26],[0,0],[g.X,0],[g.X,g.side*(W2+BR)]].map(([x,y])=>P(x,y,3));
  ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round'; ctx.beginPath(); pts.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));
  ctx.strokeStyle='rgba(33,42,50,.45)'; ctx.lineWidth=6*UI; ctx.stroke();
  ctx.setLineDash([9*UI,7*UI]); ctx.lineDashOffset=-wall*24; ctx.strokeStyle='#ffc72c'; ctx.lineWidth=3*UI; ctx.stroke(); ctx.restore();
  if(w.t>0){const t=w.t%7.5; WALKERS.forEach(q=>{if(t>=q.t0&&t<=q.t1) drawPerson(Object.assign({X:g.X,side:g.side},q),t);});}
}
// 단계별 장면. scene(u)는 단계가 시작된 뒤 u초 때의 장면을 돌려준다
const HOLD={x:(exP.X<0?-1:1)*(HALL+80),y:TAXI+46};
const inH=side=>Math.atan2(-side,0), gx=id=>gates[id].X;
const standY=(id,size)=>gates[id].side*(W2+BR+(SIZE[size||gates[id].size]||SIZE[1]).L/2);
const fit=(xs,pad,kmin,y)=>{const a=Math.min(...xs),b=Math.max(...xs),k=clamp(((b-a)/2+(pad||170))/1063,kmin||.4,1.55);return {x:(a+b)/2,k,t:clamp(40+(k-.6)*45,40,58),y:y==null?-10:y};};
const who=o=>o&&o.who?(o.who[0]==='job'?PR.jobs[o.who[1]]:PR.fixed[o.who[1]]):null;
const parkedAt=(F,T,ids)=>{const out=new Set();F.all.forEach(p=>{if(p.g&&ids.includes(p.g.id)&&p.seg.s<=T&&T<=p.seg.e)out.add(p.id);});return out;};
const hold=extra=>[exP,Object.assign({x:HOLD.x,y:HOLD.y,z:0,h:0,parked:true,ring:COL.chosen},extra||{})];
const ask=()=>[HOLD.x,HOLD.y,30,`${flOf(EX.fl)}편 / 어느 게이트로?`,{bg:'#fff',fg:'#212a32',line:COL.chosen}];
const only1=()=>new Set([EX.job]);
const rankX=(F,ids)=>{const xs=ids.map(k=>F.jobs[k]?F.jobs[k].X:0),a=Math.min(...xs),b=Math.max(...xs),r={};ids.forEach((k,i)=>r[k]=b>a?(xs[i]-a)/(b-a):0);return r;};
const ALL=D.jobs.map((_,i)=>i), obsRank=rankX(fleet('observed'),ALL), prRank=rankX(PR,ALL);
const STEPS=[
{dur:3, scene(u){const k=ease(K(u,.2,2.6));
  const q=path([[HOLD.x-460,TAXI,0],[HOLD.x-110,TAXI,0],[HOLD.x,HOLD.y,0]],k);
  return {T:EX.s,cam:{x:HOLD.x*.6,k:.5,t:36,y:10},label:`${flOf(EX.fl)}편 / 게이트를 정하기 전`,show:'parked',hide:only1(),holdPad:true,
    extra:[hold({x:q[0],y:q[1],h:k>=1?0:q[3],tug:k<1,parked:k>=1})],tags:k>=1?[ask()]:[]};}},
{dur:5, scene(u){
  const pads=[];byDist.forEach((g,r)=>{const a=K(u,.3+r*.045,.6+r*.045);if(a>0)pads.push([g.id,COL[kindOf(g.id)]||COL.ok,a]);});
  const done=u>.6+byDist.length*.045, near=byDist.filter(g=>g.d<=EX.dist).map(g=>g.X).concat([HOLD.x]);
  return {T:EX.s,cam:done?fit(near,200,.4,25):{x:0,k:1.45},label:`${flOf(EX.fl)}편을 게이트마다 넣어 보기`,show:'parked',hide:only1(),holdPad:true,dim:.7,pads,extra:[hold()],
    tags:done?[[gx(EX.chosen),standY(EX.chosen,EX.size),12,`${EX.chosen}번 / 처음으로 들어갈 수 있는 곳`,{bg:COL.chosen,fg:'#212a32'}],ask()]:[],labels:done?new Set([EX.chosen]):null};}},
{dur:3.8, scene(u){
  const sz=NEAR.size, hide=only1(), extra=[hold()], tags=[]; parkedAt(PR,EX.s,sz).forEach(id=>hide.add(id));
  sz.forEach((g,r)=>{const a=K(u,.3+r*.12,.7+r*.12);if(a>0)extra.push([exP,{x:gx(g),y:standY(g,EX.size),z:0,h:inH(gates[g].side),parked:true,alpha:.5*a,col:COL.size}]);});
  if(sz.length&&u>1.4){const cap=Math.max(...sz.map(g=>gates[g].size)),m=sz[Math.min(sz.length-1,3)];
    tags.push([gx(sz[0]),standY(sz[0]),8,`${span(sz)} / 등급 ${cap}까지만`,{bg:COL.size,fg:'#fff'}]);
    tags.push([gx(m),standY(m,EX.size),24,`${flOf(EX.fl)}편 등급 ${EX.size} / 크기 초과`,{bg:'#fff',fg:'#212a32',line:COL.size}]);}
  return {T:EX.s,cam:fit(sz.map(gx).concat([HOLD.x]),140,.4,25),label:'안 되는 이유 ① 크기',show:'parked',hide,holdPad:true,dim:.45,pads:sz.map(g=>[g,COL.size,.8]),boxes:u>.6?sz.map(g=>[g,COL.size]):null,extra,tags,labels:new Set(sz)};}},
{dur:3.8, scene(u){
  const ov=NEAR.overlap, extra=[hold()], tags=[], focus=new Set();
  ov.forEach((g,r)=>{const o=ST.status[g],p=who(o);if(!p)return;
    if(p.seg.s<=EX.s&&EX.s<=p.seg.e) focus.add(p.id); else extra.push([p,{x:p.stand.x,y:p.stand.y,z:0,h:inH(p.side),parked:true,alpha:.45*K(u,.3,.9)}]);
    if(r<3&&u>.8+r*.35) tags.push([p.stand.x,p.stand.y,16,`${flOf(o.fl)} ${clock(o.s)}~${clock(o.e)}`,{bg:'#fff',fg:'#212a32',line:COL.overlap}]);});
  return {T:EX.s,cam:fit(ov.length?ov.map(gx):[HOLD.x],150),label:'안 되는 이유 ② 시간 겹침',show:'parked',hide:only1(),holdPad:true,dim:.4,focus,ring:COL.overlap,pads:ov.map(g=>[g,COL.overlap,1]),extra,tags,labels:new Set(ov)};}},
{dur:6.5, scene(u){
  const g=NEAR.buffer[0], o=g&&ST.status[g], p=who(o), label=`안 되는 이유 ③ ${ST.buffer}분 여유`;
  if(!p) return {T:EX.s,cam:fit([HOLD.x,gx(EX.chosen)]),label,show:'parked',hide:only1(),extra:[hold()],tags:[ask()]};
  const before=o.e<=EX.s, T=before?lerp(o.e-8,EX.s,K(u,.6,5)):EX.s, tags=[], extra=[hold()];
  if(before){const S=planeState(p,T);if(S&&T<o.e+10)tags.push([S.x,S.y,18,`${flOf(o.fl)} ${clock(o.e)} 출발`,{bg:'#fff',fg:'#212a32',line:COL.buffer}]);}
  else {extra.push([p,{x:p.stand.x,y:p.stand.y,z:0,h:inH(p.side),parked:true,alpha:.45}]);tags.push([p.stand.x,p.stand.y,18,`${flOf(o.fl)} ${clock(o.s)} 도착 예정`,{bg:'#fff',fg:'#212a32',line:COL.buffer}]);}
  if(u>5) tags.push([gx(g),standY(g),8,`간격 ${o.gap}분 / ${ST.buffer}분 필요`,{bg:COL.buffer,fg:'#fff'}]);
  return {T,cam:fit([gx(g),HOLD.x],170,.4,25),label,show:'all',hide:only1(),holdPad:true,dim:.55,focus:new Set([p.id]),ring:COL.buffer,pads:[[g,COL.buffer,1]],extra,tags,labels:new Set([g])};}},
{dur:6, scene(u){
  const k=K(u,.4,2.2), q=hopState({stand:HOLD,side:1},exP,k), parked=k>=1, tags=[], pads=[[EX.chosen,COL.chosen,.7]];
  q.h=lerp(0,inH(exP.side),ease(k)); q.ring=COL.chosen; q.parked=parked;
  if(EX.alt) pads.push([EX.alt,COL.ok,.9]);
  if(parked){tags.push([exP.stand.x,exP.stand.y,18,`${EX.chosen}번 / ${EX.dist}m`,{bg:COL.chosen,fg:'#212a32'}]);tags.push([exP.stand.x*.5,0,6,`걸어서 약 ${EX.walk}분`,{bg:'#212a32',fg:'#ffc72c'}]);}
  if(EX.alt&&u>1) tags.push([gx(EX.alt),standY(EX.alt),8,`다음 후보 ${EX.alt}번 / ${EX.alt_dist}m`,{bg:COL.ok,fg:'#fff'}]);
  return {T:EX.s,cam:fit([0,exP.stand.x,HOLD.x],170,.4,25),label:`최종 배정 ${EX.chosen}번`,show:'parked',hide:only1(),holdPad:true,dim:.8,pads,extra:[[exP,q]],tags,
    arrows:u<2.8?[[[HOLD.x,HOLD.y,4],[exP.stand.x,exP.stand.y,4],K(u,.2,1.2),COL.chosen]]:null,labels:new Set([EX.chosen].concat(EX.alt?[EX.alt]:[])),walk:parked?{id:EX.chosen,t:u-2.4}:null};}},
{dur:6.5, phase:u=>u>=2.2+.4*Math.max(0,ST.zone.moved.length-1)+1.5?1:0, scene(u){
  const Z=ST.zone, H=fleet('hard'), t0=2.2, st=.4, d=1.5, ord={}; Z.moved.forEach((k,i)=>ord[k]=i);
  const at=k=>t0+st*(ord[k]||0), f=K(u,t0,t0+st*Math.max(0,Z.moved.length-1)+d);
  const tags=['A','B'].map(z=>{const v=Math.round(lerp(Z.hard[z],Z.prac[z],f));return [(z==='A'?-1:1)*(HALL+70),0,36,`${z}구역 ${v}%`,{bg:v>Z.cap?COL.overlap:COL.ok,fg:'#fff',fs:14}];});
  Z.moved.forEach(k=>{if(u>at(k)&&u<at(k)+d)return;const p=(u<=at(k)?H:PR).jobs[k];tags.push([p.stand.x,p.stand.y,14,flOf(D.jobs[k].fl),{bg:'#fff',fg:'#212a32',line:COL.chosen,fs:11.5}]);});
  const xs=Z.jobs.flatMap(k=>[H.jobs[k].X,PR.jobs[k].X]).concat([-(HALL+70),HALL+70]);
  return {T:Z.t,cam:fit(xs,110),label:f<=0?'Hard 배정':(f<1?'Hard → Practical':'Practical 배정'),show:'parked',only:new Set(Z.jobs),hop:{from:'hard',at,dur:d},focus:new Set(Z.moved),ring:COL.chosen,tags};}},
{dur:7.5, phase:u=>u>=6.2?1:0, scene(u){
  const L=ST.lp, p=PR.jobs[L.job], dec=K(u,5.2,6.2), seen=Math.floor(u/2.1), extra=[], tags=[], pads=[], inParts=L.parts.some(([g])=>g===L.final);
  L.parts.forEach(([g,v],r)=>{const keep=g===L.final, a=lerp(v,keep?1:0,dec)*K(u,.2+r*2.1,.9+r*2.1), y=standY(g,p.seg.size);
    extra.push([p,{x:gx(g),y,z:0,h:inH(gates[g].side),parked:true,alpha:a,ring:a>.02?COL.chosen:null}]); pads.push([g,COL.chosen,keep?1:1-dec*.85]);
    if(u>.6+r*2.1) tags.push([gx(g),y,16,dec<1?`${g}번에 ${v}대`:(keep?`${g}번 / 1대`:`${g}번 / 0대`),{bg:keep&&dec>=1?COL.chosen:'#fff',fg:'#212a32',line:COL.chosen}]);});
  if(!inParts){extra.push([p,{x:p.stand.x,y:p.stand.y,z:0,h:inH(p.side),parked:true,alpha:dec}]);pads.push([L.final,COL.chosen,dec]);if(dec>=1)tags.push([p.stand.x,p.stand.y,16,`${L.final}번 / 1대`,{bg:COL.chosen,fg:'#212a32'}]);}
  const cam=seen<L.parts.length?{x:gx(L.parts[seen][0]),k:.36,t:40,y:-10}:fit(L.parts.map(([g])=>gx(g)).concat([gx(L.final)]),140);
  return {T:L.t,cam,label:dec<1?'LP 완화: 0과 1 사이 값 허용':'분기: 0 또는 1로 정함',show:'parked',hide:new Set([L.job]),dim:.45,pads,extra,tags,labels:new Set(L.parts.map(([g])=>g).concat([L.final]))};}},
{dur:8.6, phase:u=>u>=8.4?1:0, scene(u){
  const t0=2.2, spread=5, d=1.2, f=K(u,t0,t0+spread+d), O=fleet('observed'), at=k=>t0+spread*(obsRank[k]||0);
  const arrows=PR.jobs.filter(p=>p&&p.seg.s<=ST.obs.t&&ST.obs.t<=p.seg.e&&O.jobs[p.id].g!==p.g).map(p=>{const a=O.jobs[p.id].stand;const t=at(p.id);return [[a.x,a.y,6],[p.stand.x,p.stand.y,6],K(u,t,t+d),COL.chosen,2,u<t||u>t+d+.5?0:.75*(1-K(u,t+d,t+d+.5)),.14];});
  const tags=f>=1?[[0,W2+30,30,`평균 걷는 거리 ${Math.round(ST.walk.observed)}m → ${Math.round(ST.walk.practical)}m`,{bg:COL.chosen,fg:'#212a32',fs:14}]]:[];
  return {T:ST.obs.t,cam:{x:0,k:1.22,t:58,y:-10},label:f<=0?'실제 배정 (그날 공항)':(f<1?'실제 배정 → Practical':'Practical 배정'),show:'parked',hop:{from:'observed',at,dur:d},arrows,tags};}},
{dur:7, phase:u=>u>=4.6?1:0, scene(u){
  const Q=ST.s1, S1=fleet('closed4'), vis=Q.visible, t0=1.6, d=1.5, shut=u>.5;
  const at=k=>{const i=vis.indexOf(k);return i>=0?t0+.3*i:t0+1.4+1.2*(prRank[k]||0);};
  const arrows=vis.map(k=>{const a=PR.jobs[k].stand,b=S1.jobs[k].stand;return [[a.x,a.y,8],[b.x,b.y,8],K(u,at(k),at(k)+d),COL.chosen];}), tags=[], e1=Q.ex;
  if(e1!=null&&u>at(e1)+d){const b=S1.jobs[e1].stand;tags.push([b.x,b.y,18,`${flOf(D.jobs[e1].fl)} ${gates[D.assign.practical[e1]].d}m → ${gates[D.assign.closed4[e1]].d}m`,{bg:COL.chosen,fg:'#212a32'}]);}
  return {T:Q.t,cam:fit(Q.closed.map(gx).concat(vis.map(k=>S1.jobs[k].X)),170),label:shut?`S1: 게이트 ${Q.closed.length}곳 신규 배정 제한`:'Practical 배정',show:'parked',base:'closed4',
    hop:{from:'practical',at,dur:d},closed:shut?new Set(Q.closed):null,focus:new Set(vis),ring:COL.chosen,dim:.75,pads:Q.closed.map(g=>[g,COL.closed,K(u,.3,.9)]),arrows,tags,labels:new Set(Q.closed)};}},
{dur:0, free:true, scene(){return {T:D.t0,cam:PRE.hall};}}
];
// 장면 그리기: 자유 보기와 단계별 설명이 같은 순서로 그린다
function actors(sc){
  const Fm=fleet(sc.base||'practical'), out=[], dim=sc.dim==null?1:sc.dim;
  for(const p of Fm.all){
    if(sc.hide&&sc.hide.has(p.id)||sc.only&&!sc.only.has(p.id)) continue;
    let S=null;
    if(sc.hop&&!p.fixed&&p.seg.s<=sc.T&&sc.T<=p.seg.e){const a=fleet(sc.hop.from).jobs[p.id];if(a&&a.g!==p.g){const t=sc.hop.at(p.id);S=hopState(a,p,K(sc.u,t,t+sc.hop.dur));}}
    if(!S) S=planeState(p,sc.T);
    if(!S||sc.show==='parked'&&!S.parked) continue;
    const f=sc.focus&&sc.focus.has(p.id); S.alpha=f?1:dim; if(f&&sc.ring) S.ring=sc.ring;
    if(sc.match&&!sc.match(p)) S.alpha=Math.min(S.alpha,.16);
    if(sc.sel&&sc.sel.kind==='plane'&&sc.sel.id===p.id){S.alpha=1;S.ring=COL.chosen;}
    out.push([p,S]);
  }
  return sc.extra?out.concat(sc.extra):out;
}
function talk(act,t){let nb=0;act.forEach(([p,S])=>{if(nb>5)return;const s=p.seg;let txt=null;
  if(p.outDep&&t>s.e+7&&t<s.e+11) txt=s.fl.split('/').pop()+' 출발!'; else if(p.inArr&&t>s.s-1.5&&t<s.s+1.2) txt=s.fl.split('/')[0]+' 도착';
  if(txt&&!p.fixed){const q=P(S.x,S.y,S.z+20);if(q[0]>0&&q[0]<Cw){bubble(q[0],q[1],txt,p.col);nb++;}}});}
function hudFree(t,nPlanes,nPeople){
  const hs=clamp(Cw/760,.6,1); ctx.save();ctx.scale(hs,hs);const cw=Cw/hs;
  ctx.fillStyle='rgba(33,42,50,.92)';round(14,14,292,74,12);ctx.fill();
  ctx.fillStyle='#9eabb6';ctx.font='500 12px '+SANS;ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText(D.labels[model],28,36);
  ctx.fillStyle='#ffc72c';ctx.font='600 30px '+MONO;ctx.fillText(clock(t),28,72);
  ctx.fillStyle='#dce3e8';ctx.font='500 12.5px '+SANS;ctx.fillText('게이트에 선 비행기 '+nPlanes+'대',134,52);ctx.fillText('걷는 사람 '+nPeople+'명',134,72);
  if(t>=600){ctx.fillStyle='rgba(33,42,50,.85)';round(cw-250,14,236,30,10);ctx.fill();ctx.fillStyle='#ffc72c';ctx.font='600 12.5px '+SANS;ctx.fillText('10시 이후 시작 구간은 고정 (회색 꼬리)',cw-240,34);}
  ctx.restore();
}
function hudStory(label,t){
  const hs=clamp(Cw/760,.6,1); ctx.save();ctx.scale(hs,hs);ctx.font='600 12.5px '+SANS;const w=Math.max(150,ctx.measureText(label).width+30);
  ctx.fillStyle='rgba(33,42,50,.92)';round(14,14,w,66,12);ctx.fill();
  ctx.fillStyle='#c9d2d9';ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.fillText(label,28,35);
  ctx.fillStyle='#ffc72c';ctx.font='600 26px '+MONO;ctx.fillText(clock(t),28,68);
  ctx.restore();
}
function render(sc){
  const r=cv.getBoundingClientRect(), dpr=Math.min(2,window.devicePixelRatio||1);
  if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.width*.56*dpr);}
  Cw=cv.width/dpr; Ch=cv.height/dpr; UI=clamp(Cw/760,.72,1); ctx.setTransform(dpr,0,0,dpr,0,0); setCam(); tagRects=[];
  const closed=sc.closed||EMPTY, lab=sc.labels||EMPTY;
  ground();
  if(sc.holdPad){quad(HOLD.x-80,HOLD.y-28,HOLD.x+80,HOLD.y+28,.3,'#dfe6ea');ctx.save();ctx.setLineDash([7,5]);quad(HOLD.x-80,HOLD.y-28,HOLD.x+80,HOLD.y+28,.4,null,'#e0ac12');ctx.restore();}
  (sc.pads||[]).forEach(q=>pad(q[0],q[1],q[2]));
  const act=actors(sc);
  const backs=act.filter(([p,S])=>S.y<0&&!S.fly).sort((a,b)=>a[1].y-b[1].y), fronts=act.filter(([p,S])=>S.y>=0&&!S.fly).sort((a,b)=>a[1].y-b[1].y), flys=act.filter(([p,S])=>S.fly);
  D.gates.filter(g=>g.side<0).forEach(g=>bridge(g,closed.has(g.id),lab.has(g.id)));
  backs.forEach(([p,S])=>drawPlane(p,S));
  terminalBack(); terminalFloor();
  const walking=(sc.people||[]).filter(q=>sc.T>=q.t0&&sc.T<=q.t1).sort((a,b)=>a.lane-b.lane);
  walking.forEach(q=>drawPerson(q,sc.T));
  if(sc.walk) walkLine(sc.walk);
  terminalFront();
  D.gates.filter(g=>g.side>0).forEach(g=>bridge(g,closed.has(g.id),lab.has(g.id)));
  fronts.forEach(([p,S])=>drawPlane(p,S));
  flys.forEach(([p,S])=>drawPlane(p,S));
  (sc.boxes||[]).forEach(b=>gateBox(b[0],b[1]));
  (sc.arrows||[]).forEach(a=>arrow(a[0],a[1],a[2],a[3],a[4],a[5],a[6]));
  lab.forEach(id=>{const g=gates[id];if(g)tag(g.X,g.side*W2,6,id,{mono:true,fs:12,lift:2,below:g.side<0,bg:closed.has(id)?COL.closed:'#212a32',fg:closed.has(id)?'#fff':'#ffc72c'});});
  if(sc.free) talk(act,sc.T);
  (sc.tags||[]).forEach(t=>tag(t[0],t[1],t[2],t[3],t[4]));
  if(sc.sel&&sc.sel.kind==='plane'){const it=act.find(a=>a[0].id===sc.sel.id);if(it)tag(it[1].x,it[1].y,it[1].z+26,it[0].seg.fl,{bg:COL.chosen,fg:'#212a32'});}
  if(sc.free){hits=[];
    act.forEach(([p,S])=>{if(p.id==null)return;const q=P(S.x,S.y,S.z+4);if(q[2]>0)hits.push({kind:'plane',id:p.id,x:q[0],y:q[1],r:Math.max(10,F*p.P.L*.42/q[2])});});
    D.gates.forEach(g=>{const q=P(g.X,g.side*(W2+BR+24),2);if(q[2]>0)hits.push({kind:'gate',id:g.id,x:q[0],y:q[1],r:Math.max(9,F*22/q[2])});});}
  if(sc.free) hudFree(sc.T,act.filter(([p,S])=>S.parked).length,walking.length); else hudStory(sc.label,sc.T);
}
// 설명 카드: 단계마다 보조 그림(시간 막대, 비율 막대, 분기 나무)을 함께 보여 준다
const chip=(c,t)=>`<span><i style="background:${c}"></i>${esc(t)}</span>`;
const bars=(rows,unit)=>{const mx=Math.max(...rows.map(r=>r.v))*1.1;return `<div class="gs-bars">${rows.map(r=>`<span${r.dim?' style="opacity:.25"':''}>${esc(r.label)}</span><b style="width:${(100*r.v/mx).toFixed(1)}%;background:${r.c}${r.dim?';opacity:.18':''}"></b><em${r.dim?' style="opacity:.25"':''}>${Math.round(r.v)}${unit}</em>`).join('')}</div>`;};
const aidW=()=>clamp(Math.round(aidEl.clientWidth||440),300,440);
function gantt(rows,t0,t1,rh){
  rh=rh||30; const W=aidW(),left=84,right=10,top=4,H=top+rows.length*rh+22, X=t=>left+(clamp(t,t0,t1)-t0)/(t1-t0)*(W-left-right);
  let s=`<svg class="gs-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
  const st=t1-t0>240?60:30;
  for(let t=Math.ceil(t0/st)*st;t<=t1;t+=st) s+=`<line class="gl" x1="${X(t)}" x2="${X(t)}" y1="${top}" y2="${H-18}"/><text class="ax" x="${X(t)}" y="${H-4}" text-anchor="middle">${clock(t)}</text>`;
  rows.forEach((r,i)=>{const y=top+i*rh;s+=`<text x="${left-8}" y="${y+rh/2+4.5}" text-anchor="end">${esc(r.label)}</text>`;
    r.bars.forEach(b=>{const x0=X(b.s),x1=X(b.e);
      s+=b.dash?`<rect x="${x0}" y="${y+2}" width="${x1-x0}" height="${rh-4}" rx="5" fill="none" stroke="${b.dash}" stroke-width="2" stroke-dasharray="5 4"/>`
               :`<rect x="${x0}" y="${y+5}" width="${Math.max(1.5,x1-x0)}" height="${rh-10}" rx="5" fill="${b.fill}"${b.stroke?` stroke="${b.stroke}" stroke-width="1.5"`:''}/>`;
      if(b.txt) s+=`<text x="${(x0+x1)/2}" y="${y+rh/2+4.5}" text-anchor="middle" style="fill:${b.ink||'#212a32'};font-weight:700">${esc(b.txt)}</text>`;});});
  return s+'</svg>';
}
function zoneBars(ph){
  const Z=ST.zone,W=aidW(),left=84,right=72,rh=34,H=2*rh+24,bw=W-left-right;
  const row=(y,name,sh)=>{const a=sh.A/100,b=sh.B/100,bad=Math.max(sh.A,sh.B)>Z.cap;
    let s=`<text x="${left-8}" y="${y+rh/2+4.5}" text-anchor="end">${name}</text><rect x="${left}" y="${y+6}" width="${bw*a}" height="${rh-12}" fill="#2a78d6"/><rect x="${left+bw*a}" y="${y+6}" width="${bw*b}" height="${rh-12}" fill="#f2c14e"/>`;
    if(a>=.12) s+=`<text x="${left+bw*a/2}" y="${y+rh/2+4.5}" text-anchor="middle" style="fill:#fff;font-weight:700">A ${sh.A}%</text>`;
    if(b>=.12) s+=`<text x="${left+bw*a+bw*b/2}" y="${y+rh/2+4.5}" text-anchor="middle" style="fill:#212a32;font-weight:700">B ${sh.B}%</text>`;
    return s+`<text x="${left+bw+8}" y="${y+rh/2+4.5}" style="font-weight:700;fill:${bad?COL.closed:'currentColor'}">${bad?'한도 초과':'통과'}</text>`;};
  let s=`<svg class="gs-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">`+row(2,'Hard',Z.hard)+`<g opacity="${ph?1:.18}">`+row(2+rh,'Practical',Z.prac)+'</g>';
  new Set([100-Z.cap,Z.cap]).forEach(v=>{const x=left+bw*v/100;s+=`<line x1="${x}" x2="${x}" y1="2" y2="${2*rh+6}" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/><text class="ax" x="${x}" y="${H-3}" text-anchor="middle">${v}%</text>`;});
  return s+'</svg>'+`<p class="gs-note">${Z.hour}시에 떠나는 ${Z.jobs.length}편, 출발 승객 ${fmt(Z.total)}명 / 한 구역 ${Z.cap}%까지 (P3) / 파랑 A구역, 노랑 B구역</p>`;
}
function tree(ph){
  const L=ST.lp,g0=L.parts[0][0],fin=L.final,leftWins=ph?fin===g0:null,W=aidW(),H=176,lx=Math.round(W*.255),rx=Math.round(W*.745),bx=fin===g0?lx:rx,cw=Math.min(196,Math.round(W*.47)),fs=W<380?' font-size="12"':'';
  const node=(x,y,w,t,hl)=>`<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="9" style="fill:${hl?COL.chosen:'var(--gs-soft)'};stroke:${hl?'#212a32':'var(--gs-line)'};stroke-width:1.2"/><text x="${x}" y="${y+4.5}" text-anchor="middle"${hl?' style="fill:#212a32;font-weight:700"':''}${fs}>${esc(t)}</text>`;
  const line=(x1,y1,x2,y2,hl)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${hl?'#d9a514':'var(--gs-line)'};stroke-width:${hl?3:1.5}"/>`;
  let s=`<svg class="gs-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">`+line(W/2,37,lx,73,leftWins===true)+line(W/2,37,rx,73,leftWins===false)+(ph?line(bx,103,bx,137,true):'');
  s+=node(W/2,22,Math.min(330,W-16),`LP 답: ${L.parts.map(([g,v])=>`${g}번 ${v}대`).join(' / ')}`,false)+node(lx,88,cw,`${g0}번에 둔다 (x=1)`,leftWins===true)+node(rx,88,cw,`${g0}번에 안 둔다 (x=0)`,leftWins===false);
  const cg=Math.min(230,W-16); if(ph) s+=node(clamp(bx,cg/2+8,W-cg/2-8),152,cg,`… 계속 나누면 ${fin}번`,true);
  return s+'</svg>'+`<p class="gs-note">분기 예시 / 노드 ${fmt(L.nodes)}개 / LP 완화값 ${fmt1(L.obj)} → 최종 배정 ${fmt1(L.best)} 승객·분</p>`;
}
const nOk=D.gates.filter(g=>kindOf(g.id)==='ok').length, nNear=NEAR.size.length+NEAR.overlap.length+NEAR.buffer.length+NEAR.closed.length;
const AIDS=[
  ()=>gantt([{label:`${flOf(EX.fl)}편`,bars:[{s:EX.s,e:EX.e,fill:COL.chosen,stroke:'#212a32',txt:`${EX.e-EX.s}분`}]}],360,D.t1,34)+`<p class="gs-note">06:00~11:30 중 ${flOf(EX.fl)}편이 게이트를 쓰는 시간</p>`,
  ()=>`<div class="gs-chips">${chip(COL.size,`크기가 안 맞음 ${NEAR.size.length}곳`)}${chip(COL.overlap,`시간이 겹침 ${NEAR.overlap.length}곳`)}${chip(COL.buffer,`${ST.buffer}분 여유 부족 ${NEAR.buffer.length}곳`)}${chip(COL.ok,`들어갈 수 있음 ${nOk}곳`)}${chip(COL.chosen,`최종 배정 ${EX.chosen}번`)}</div><p class="gs-note">${EX.chosen}번(${EX.dist}m)보다 가까운 게이트 ${nNear}곳은 모두 막힘</p>`,
  ()=>{const sz=NEAR.size;if(!sz.length)return '';const cap=Math.max(...sz.map(g=>gates[g].size));return `<div class="gs-chips">${chip(COL.size,`${span(sz)}: 등급 ${cap}까지`)}${chip(COL.chosen,`${flOf(EX.fl)}편: 등급 ${EX.size}`)}</div><p class="gs-note">크기 등급 1 소형 ~ 4 초대형 / 제약식 H3</p>`;},
  ()=>{const ov=NEAR.overlap.slice(0,3);if(!ov.length)return '';const os=ov.map(g=>ST.status[g]);
    const t0=Math.floor((Math.min(EX.s,...os.map(o=>o.s))-10)/30)*30, t1=Math.ceil((Math.max(EX.e,...os.map(o=>o.e))+10)/30)*30;
    return gantt([{label:`${flOf(EX.fl)}편`,bars:[{s:EX.s,e:EX.e,fill:COL.chosen,stroke:'#212a32'}]}].concat(ov.map((g,i)=>({label:`${g}번`,bars:[{s:os[i].s,e:os[i].e,fill:'#9aa5b1'},{s:Math.max(os[i].s,EX.s),e:Math.min(os[i].e,EX.e),fill:COL.overlap,txt:'겹침',ink:'#fff'}]}))),t0,t1)
      +`<p class="gs-note">회색: 그 게이트에 이미 있는 비행기 / 빨강: 겹치는 시간 / 제약식 H2</p>`;},
  ()=>{const g=NEAR.buffer[0];if(!g)return '';const o=ST.status[g],before=o.e<=EX.s,a=before?o.e:EX.e,b=before?EX.s:o.s,t0=Math.floor((a-60)/30)*30,t1=Math.ceil((b+60)/30)*30;
    const prev=before?{s:o.s,e:o.e,fill:'#9aa5b1',txt:flOf(o.fl)}:{s:EX.s,e:EX.e,fill:COL.chosen,stroke:'#212a32',txt:flOf(EX.fl)}, next=before?{s:EX.s,e:EX.e,fill:COL.chosen,stroke:'#212a32',txt:flOf(EX.fl)}:{s:o.s,e:o.e,fill:'#9aa5b1',txt:flOf(o.fl)};
    return gantt([{label:`${g}번`,bars:[prev,next,{s:a,e:b,fill:COL.buffer,txt:`${o.gap}분`,ink:'#fff'},{s:a,e:a+ST.buffer,dash:COL.buffer}]}],t0,t1,40)
      +`<p class="gs-note">점선 상자: 필요한 여유 ${ST.buffer}분 / 주황: 실제 간격 ${o.gap}분 / 실무 조건 P1</p>`;},
  ()=>`<div class="gs-formula"><b>${EX.pax}</b>명 × <b>${EX.walk}</b>분 = <b>${fmt(EX.cost)}</b> 승객·분</div><p class="gs-note">${EX.chosen}번까지 ${EX.dist}m ÷ 분당 ${D.speed}m = 약 ${EX.walk}분${EX.alt?` / 다음 후보 ${EX.alt}번(${EX.alt_dist}m)이면 ${fmt(EX.alt_cost)} 승객·분`:''}</p>`,
  zoneBars,
  tree,
  ph=>bars([{label:'실제 배정',v:ST.walk.observed,c:'#9aa5b1'},{label:'Practical',v:ST.walk.practical,c:COL.chosen,dim:!ph}],'m')+`<p class="gs-note">평균 걷는 거리(이 과제의 거리 가정) / 게이트가 바뀐 비행기 ${ST.obs.changed} / ${ST.obs.total}대</p>`,
  ph=>`<div class="gs-chips">${ST.s1.closed.map(g=>chip(COL.closed,`${g}번 신규 배정 제한`)).join('')}</div>`+bars([{label:'Practical',v:ST.walk.practical,c:COL.chosen},{label:'S1',v:ST.walk.closed4,c:COL.closed,dim:!ph}],'m')+`<p class="gs-note">평균 걷는 거리 / 다른 게이트를 받은 비행기 ${ST.s1.changed}대</p>`,
  ()=>''
];
// 조작
const stepsEl=$('.gs-steps'), noEl=$('.gs-no'), titleEl=$('.gs-title'), bodyEl=$('.gs-body'), aidEl=$('.gs-aid');
const prevB=$('.gs-prev'), nextB=$('.gs-next'), againB=$('.gs-again'), freeB=$('.gs-free');
stepsEl.innerHTML=TX.map((t,i)=>`<li><button type="button" aria-label="${i+1}단계: ${esc(t.title)}" title="${esc(t.title)}">${i+1}</button></li>`).join('');
const stepBtns=[...stepsEl.querySelectorAll('button')], camBtns=[...box.querySelectorAll('.gs-cam')];
const readTime=i=>clamp(TX[i].body.length/8,7,30);
let phase=-1;
const phaseOf=u=>STEPS[step].phase?STEPS[step].phase(u):0;
function setPlay(v){playing=v;const b=$('.gs-play');b.textContent=v?'멈춤':'재생';b.setAttribute('aria-pressed',String(v));}
function go(n){
  step=clamp(n,0,N-1); tau=reduce?STEPS[step].dur:0; if(reduce) snap=true; store.set({sel:null});
  const t=TX[step], free=!!STEPS[step].free;
  noEl.textContent=`${step+1} / ${N}`; titleEl.textContent=t.title; bodyEl.innerHTML=glue(esc(t.body)); phase=phaseOf(tau); aidEl.innerHTML=AIDS[step](phase);
  stepBtns.forEach((b,i)=>{if(i===step)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');b.classList.toggle('done',i<step);});
  prevB.disabled=step===0; nextB.disabled=step===N-1; againB.hidden=free;
  freeB.textContent=free?'처음부터 단계별로 보기':'건너뛰고 자유롭게 보기';
  $('.gs-freebox').hidden=!free; box.classList.toggle('gs-free',free);
  if(free){mode='free';T=reduce?480:D.t0;userPaused=false;camMode='tour';tourAt=performance.now();box.dataset.tour='hall';freeGoal={...PRE.hall};
    camBtns.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cam==='tour')));setPlay(visible&&!reduce);}
  else {mode='story';setPlay(false);}
}
prevB.onclick=()=>go(step-1); nextB.onclick=()=>go(step+1); againB.onclick=()=>{tau=0;};
freeB.onclick=()=>go(STEPS[step].free?0:N-1);
$('.gs-auto').onchange=e=>{auto=e.target.checked;};
stepBtns.forEach((b,i)=>b.onclick=()=>go(i));
box.addEventListener('keydown',e=>{if(e.target.closest('input,select'))return;
  if(e.key==='Escape'&&store.s.sel){store.set({sel:null});return;}
  if(e.key==='ArrowRight'&&step<N-1){go(step+1);e.preventDefault();} else if(e.key==='ArrowLeft'&&step>0){go(step-1);e.preventDefault();}});
$('.gs-play').onclick=()=>{userPaused=playing;setPlay(!playing);};
$('.gs-reset').onclick=()=>{T=D.t0;};
$('.gs-speed').onchange=e=>{speed=+e.target.value;};
$('.gs-model').onchange=e=>{model=e.target.value;refreshUI();};
$('.gs-filter').onchange=e=>{store.set({filter:e.target.value});};
$('.gs-time').oninput=e=>{T=+e.target.value;};
$('.gs-time').min=D.t0; $('.gs-time').max=D.t1;
camBtns.forEach(b=>b.onclick=()=>{camMode=b.dataset.cam;camBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  if(camMode==='tour'){tourAt=performance.now();box.dataset.tour='hall';freeGoal={...PRE.hall};} else freeGoal={...PRE[camMode]}; if(box.dataset.instant) snap=true;});
// 자유 보기의 화면 상태(선택한 것, 강조 조건)는 한곳(store)에 두고, 패널과 지표는 이 상태만 읽어 다시 그린다.
// 상태 계산 같은 판단 규칙은 아래 함수들에만 두고, 그리기(render)는 결과만 받아 그린다.
const store={s:{sel:null,filter:'all'},subs:[],set(p){Object.assign(this.s,p);this.subs.forEach(f=>f());},on(f){this.subs.push(f);}};
const MODELS=['hard','practical','closed4','buffer30'].filter(k=>D.assign[k]), SHORT={hard:'Hard',practical:'Practical',closed4:'S1',buffer30:'S2'};
let hits=[], uiAt=0, panelLast='';
function statusOf(seg,t){return t<seg.s-12?'아직 오지 않음':t<seg.s?'게이트로 오는 중':t<=seg.e?'게이트 사용 중':t<=seg.e+12?'떠나는 중':'떠남';}
function lineup(m,gid){return fleet(m).all.filter(q=>q.g&&q.g.id===gid).sort((a,b)=>a.seg.s-b.seg.s);}
function planeInfo(m,id,t){
  const Fm=fleet(m), p=id>=1000?Fm.fixed[id-1000]:Fm.jobs[id]; if(!p) return null;
  const s=p.seg, g=p.g, rows=[['상태',statusOf(s,t)],
    ['게이트',g?`${g.id}번 / ${g.zone}구역 / ${g.d}m (걸어서 약 ${(g.d/D.speed).toFixed(1)}분)`:'원격 주기장'],
    ['쓰는 시간',`${clock(s.s)}~${clock(s.e)} (${s.e-s.s}분)`],['승객',`${s.arr+s.dep}명 (도착 ${s.arr} / 출발 ${s.dep})`]];
  if(g){const L=lineup(m,g.id),i=L.indexOf(p),pv=i>0?L[i-1]:null,nx=i>=0&&i<L.length-1?L[i+1]:null;
    rows.push(['앞 비행기',pv?`${flOf(pv.seg.fl)} ${clock(pv.seg.e)} 떠남 / 간격 ${s.s-pv.seg.e}분`:'없음']);
    rows.push(['뒤 비행기',nx?`${flOf(nx.seg.fl)} ${clock(nx.seg.s)} 들어옴 / 간격 ${nx.seg.s-s.e}분`:'없음']);}
  if(!p.fixed) rows.push(['모형별 게이트',[`실제 ${s.obs}`].concat(MODELS.map(k=>`${SHORT[k]} ${D.assign[k][id]}`)).join(' / ')]);
  return {title:s.fl,sub:`${s.ac} / 등급 ${s.size}${p.fixed?' / 옮기지 않는 고정 비행기':''}`,rows};
}
function gateInfo(m,gid,t){
  const g=gates[gid], L=lineup(m,gid), now=L.find(q=>q.seg.s-12<=t&&t<=q.seg.e+12), nx=L.find(q=>q.seg.s>t&&q!==now), shut=(D.closed[m]||[]).includes(gid);
  return {title:`${gid}번 게이트`,sub:`${g.zone}구역 / ${g.d}m / 등급 ${g.size}까지`,rows:[
    ['상태',shut?'신규 배정 제한 (고정 일정 유지)':now?`${flOf(now.seg.fl)} ${statusOf(now.seg,t)}`:'비어 있음'],
    ['다음 비행기',nx?`${flOf(nx.seg.fl)} ${clock(nx.seg.s)} 들어옴`:'없음'],
    ['오늘 이용',`${L.length}대 (고정 ${L.filter(q=>q.fixed).length}대 포함)`]]};
}
// 지표: 지금 시각과 고른 모형에서 바로 계산한다
function kpis(m,t){
  const parked=fleet(m).all.filter(p=>p.g&&p.seg.s<=t&&t<=p.seg.e), pax=parked.reduce((a,p)=>a+p.seg.arr+p.seg.dep,0);
  const walk=pax?parked.reduce((a,p)=>a+(p.seg.arr+p.seg.dep)*p.g.d,0)/pax:0, h=Math.floor(t/60), dep={A:0,B:0}; let tot=0;
  D.jobs.forEach((j,i)=>{if(j.end==='D'&&Math.floor(j.e/60)===h){const g=gates[D.assign[m][i]];tot+=j.dep;if(g)dep[g.zone]+=j.dep;}});
  const top=Math.max(dep.A,dep.B), cap=Math.max(600,.6*tot);
  return [{k:'게이트 사용 중',v:`${parked.length} / ${D.gates.length}`,n:'지금 서 있는 비행기'},
    {k:'평균 보행거리',v:pax?`${Math.round(walk)}m`:'-',n:'지금 서 있는 비행기의 승객 기준'},
    {k:`${String(h).padStart(2,'0')}시 출발 승객`,v:tot?`A ${Math.round(100*dep.A/tot)}% / B ${Math.round(100*dep.B/tot)}%`:'출발 없음',warn:tot>0&&top>cap+1e-6,n:`한 구역 ${tot?Math.round(100*cap/tot):60}%까지 (P3)`},
    {k:'10~30분 간격 연결',v:`${D.pairs[m].length}쌍`,n:'지연이 번질 수 있는 연결, 오늘 전체'}];
}
const kpiEl=$('.gs-kpis'); let kpiLast='';
function kpiHTML(list){return list.map(x=>`<div class="gs-kpi"><span>${esc(x.k)}</span><b${x.warn?' class="warn"':''}>${esc(x.v)}</b><small>${esc(x.n)}</small></div>`).join('');}
// 강조 조건: 고른 조건에 맞는 비행기만 또렷하게, 나머지는 흐리게
let matchKey='', matchFn=null;
function matcher(){
  const key=model+'|'+store.s.filter; if(key===matchKey) return matchFn; matchKey=key; const f=store.s.filter;
  if(f==='risk'){const ids=new Set(D.pairs[model].flatMap(x=>[x[0],x[1]])); matchFn=p=>ids.has(p.id);}
  else if(f==='big') matchFn=p=>!p.fixed&&p.seg.size>=3;
  else if(f==='moved') matchFn=p=>!p.fixed&&p.seg.obs!==D.assign[model][p.id];
  else matchFn=null;
  return matchFn;
}
const panelEl=$('.gs-panel');
function panelHTML(info,t){return `<div class="gp-head"><div><b>${esc(info.title)}</b><span>${esc(info.sub)}</span></div><button type="button" class="gp-close" aria-label="닫기">닫기</button></div>`
  +`<dl class="gp-rows">${info.rows.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="gp-foot">마지막 갱신 ${clock(t)} (화면 시계 기준)</p>`;}
function refreshUI(){
  const sel=mode==='free'?store.s.sel:null, info=sel?(sel.kind==='plane'?planeInfo(model,sel.id,T):gateInfo(model,sel.id,T)):null;
  panelEl.hidden=!info; const h=info?panelHTML(info,T):''; if(h!==panelLast){panelLast=h;panelEl.innerHTML=h;}
  if(mode==='free'){const k=kpiHTML(kpis(model,T)); if(k!==kpiLast){kpiLast=k;kpiEl.innerHTML=k;}}
}
store.on(refreshUI);
panelEl.addEventListener('click',e=>{if(e.target.closest('.gp-close'))store.set({sel:null});});
// 전략 게임식 카메라(자유 보기): 끌면 좌우로 이동, 화면을 한 번 누른 뒤에는 휠로 확대·축소, 지도 밖으로는 못 나간다.
// 휠은 화면을 누른 뒤에만 받는다. 보고서를 스크롤하다 그림 위를 지날 때 갑자기 확대되지 않게 하려는 것이다.
const LIM={x:[-LEN-60,LEN+60],k:[.3,1.55]};
let drag=null, wheelOn=false;
function manualCam(){camMode='manual';camBtns.forEach(x=>x.setAttribute('aria-pressed','false'));freeGoal={x:cam.x,k:cam.k};}
function zoomBy(f){if(mode!=='free')return;if(camMode!=='manual')manualCam();freeGoal.k=clamp(freeGoal.k*f,LIM.k[0],LIM.k[1]);}
cv.addEventListener('pointerdown',e=>{if(mode!=='free')return;drag={x:e.clientX,y:e.clientY,moved:false};wheelOn=true;try{cv.setPointerCapture(e.pointerId);}catch(err){}});
cv.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)+Math.abs(e.clientY-drag.y)<5)return;
  if(!drag.moved){drag.moved=true;if(camMode!=='manual')manualCam();}
  freeGoal.x=clamp(freeGoal.x-dx*1190*cam.k/F,LIM.x[0],LIM.x[1]); drag.x=e.clientX; drag.y=e.clientY;});
cv.addEventListener('pointerup',e=>{if(!drag)return;const click=!drag.moved;drag=null;if(click)pick(e);});
cv.addEventListener('pointercancel',()=>{drag=null;});
cv.addEventListener('pointerleave',()=>{if(!drag)wheelOn=false;});
cv.addEventListener('wheel',e=>{if(mode!=='free'||!(wheelOn||e.ctrlKey))return;e.preventDefault();zoomBy(Math.exp(e.deltaY*.0012));},{passive:false});
box.querySelectorAll('.gs-zoom').forEach(b=>b.onclick=()=>zoomBy(b.dataset.z==='in'?.8:1.25));
function pick(e){
  const r=cv.getBoundingClientRect(), x=e.clientX-r.left, y=e.clientY-r.top; let best=null, bd=1e9;
  for(const h of hits){const d=Math.hypot(h.x-x,h.y-y), score=h.kind==='plane'?d:d+1000; if(d<h.r&&score<bd){bd=score;best=h;}}
  store.set({sel:best?{kind:best.kind,id:best.id}:null});
}
box.gsGoto=(n,t)=>{go(n);tau=t||0;snap=true;};
box.gsState=()=>({mode,step,tau:+tau.toFixed(2),visible,T:+T.toFixed(1),playing,sel:store.s.sel,filter:store.s.filter});
box.gsHits=()=>hits.map(h=>({...h}));
box.gsBench=n=>{const sc=mode==='free'?{T,u:0,cam:freeGoal,show:'all',base:model,people:fleet(model).people,closed:new Set(D.closed[model]||[]),free:true,match:matcher()}:STEPS[step].scene(tau);sc.u=tau;const t0=performance.now();for(let i=0;i<n;i++)render(sc);return +((performance.now()-t0)/n).toFixed(2);};
let lastAidW=0; window.addEventListener('resize',()=>{const w=aidW(); if(w!==lastAidW){lastAidW=w; aidEl.innerHTML=AIDS[step](phase);}});
function frame(){
  const now=performance.now(), dt=last?Math.min(.1,(now-last)/1000):0; last=now; wall+=dt;
  let sc;
  if(mode==='story'){
    if((visible||box.dataset.instant)&&!box.dataset.freeze) tau+=dt;
    sc=STEPS[step].scene(tau); sc.u=tau;
    const ph=phaseOf(tau); if(ph!==phase){phase=ph;aidEl.innerHTML=AIDS[step](ph);}
    if(auto&&step<N-1&&tau>STEPS[step].dur+readTime(step)) go(step+1);
  } else {
    if(playing){T+=dt*5*speed; if(T>D.t1) T=D.t0;}
    if(camMode==='tour'&&now-tourAt>9500){tourAt=now;const i=(TOUR.indexOf(box.dataset.tour||'hall')+1)%TOUR.length;box.dataset.tour=TOUR[i];freeGoal={...PRE[TOUR[i]]};}
    const sel=store.s.sel, gsel=sel&&sel.kind==='gate'?sel.id:null;
    sc={T,u:0,cam:freeGoal,show:'all',base:model,people:fleet(model).people,closed:new Set(D.closed[model]||[]),free:true,sel,
        pads:gsel?[[gsel,COL.chosen,1]]:null,labels:gsel?new Set([gsel]):null,match:matcher()};
    if(wall-uiAt>.3){uiAt=wall;refreshUI();}
    $('.gs-time').value=T; $('.gs-clock').textContent=clock(T);
  }
  const g=camFull(sc.cam); if(snap){cam=g;snap=false;}
  const r=Math.min(1,dt*1.6); cam.x+=(g.x-cam.x)*r; cam.k+=(g.k-cam.k)*r; cam.t+=(g.t-cam.t)*r; cam.y+=(g.y-cam.y)*r;
  render(sc);
  requestAnimationFrame(frame);
}
if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;
  if(mode==='free'){if(visible&&!reduce&&!userPaused)setPlay(true);else if(!visible)setPlay(false);}}),{threshold:.3}).observe(cv);}
go(0);
requestAnimationFrame(frame);
})();
document.querySelector('#gate-sim .gs-free')?.click(); // 바로 자유롭게 보기로 연다
