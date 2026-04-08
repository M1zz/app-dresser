// export.js — Xcode project & Swift file export

window.ExportManager = (function() {

  function downloadFile(name, content) {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    URL.revokeObjectURL(url);
  }

  function exportSwift() {
    [
      { n: 'AppTheme.swift', g: CodeGen.genTheme },
      { n: 'Models.swift', g: CodeGen.genModel },
      { n: 'ContentView.swift', g: CodeGen.genMain },
    ].forEach((f, i) => setTimeout(() => downloadFile(f.n, f.g()), i * 300));
  }

  function copyAll() {
    const a = `// ===== AppTheme.swift =====\n\n${CodeGen.genTheme()}\n\n// ===== Models.swift =====\n\n${CodeGen.genModel()}\n\n// ===== ContentView.swift =====\n\n${CodeGen.genMain()}`;
    navigator.clipboard.writeText(a);
  }

  async function exportXcode() {
    const el = document.getElementById;
    document.getElementById('exportOptions').style.display = 'none';
    document.getElementById('exportProgress').classList.add('active');
    document.getElementById('epText').textContent = 'Xcode 프로젝트 생성 중...';

    await new Promise(r => setTimeout(r, 200));
    const projName = window.state.appName.replace(/[^a-zA-Z0-9]/g, '') || 'MyApp';
    const zip = new JSZip();
    const root = zip.folder(projName);
    const src = root.folder(projName);

    src.file(`${projName}App.swift`, CodeGen.genAppEntry());
    src.file('ContentView.swift', CodeGen.genMain());
    src.file('AppTheme.swift', CodeGen.genTheme());
    src.file('Models.swift', CodeGen.genModel());

    const assets = src.folder('Assets.xcassets');
    assets.file('Contents.json', '{\n  "info" : { "author" : "xcode", "version" : 1 }\n}');
    assets.folder('AccentColor.colorset').file('Contents.json', '{\n  "colors" : [{ "idiom" : "universal" }],\n  "info" : { "author" : "xcode", "version" : 1 }\n}');
    assets.folder('AppIcon.appiconset').file('Contents.json', '{\n  "images" : [{ "idiom" : "universal", "platform" : "ios", "size" : "1024x1024" }],\n  "info" : { "author" : "xcode", "version" : 1 }\n}');
    src.folder('Preview Content').folder('Preview Assets.xcassets').file('Contents.json', '{\n  "info" : { "author" : "xcode", "version" : 1 }\n}');

    document.getElementById('epText').textContent = 'project.pbxproj 생성 중...';
    await new Promise(r => setTimeout(r, 100));

    root.folder(`${projName}.xcodeproj`).file('project.pbxproj', generatePbxproj(projName));

    document.getElementById('epText').textContent = 'ZIP 압축 중...';
    await new Promise(r => setTimeout(r, 100));

    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${projName}.zip`; a.click();
    URL.revokeObjectURL(url);

    document.getElementById('epText').textContent = '✅ 다운로드 완료!';
    setTimeout(() => document.getElementById('exportModal').classList.remove('open'), 1200);
  }

  function generatePbxproj(name) {
    let _c = 0;
    const uid = tag => {
      _c++;
      const s = 'AABBCCDD' + String(_c).padStart(8, '0') + tag.substring(0, 8).split('').map(c => c.charCodeAt(0).toString(16)).join('').substring(0, 8).padEnd(8, '0');
      return s.toUpperCase().substring(0, 24);
    };
    const projId=uid('project'),mainGrpId=uid('maingrp'),srcGrpId=uid('srcgrp'),prodGrpId=uid('prodgrp'),targetId=uid('target'),bclProj=uid('cfglistp'),bclTarget=uid('cfglistt'),cfgDP=uid('dbgp'),cfgRP=uid('relp'),cfgDT=uid('dbgt'),cfgRT=uid('relt'),srcPhase=uid('srcphase'),resPhase=uid('resphase'),fwPhase=uid('fwphase'),previewGrpId=uid('prevgrp');
    const swf=[{name:`${name}App.swift`,v:'appEntry'},{name:'ContentView.swift',v:'cv'},{name:'AppTheme.swift',v:'at'},{name:'Models.swift',v:'md'}];
    swf.forEach(f=>{f.fr=uid('fr'+f.v);f.bf=uid('bf'+f.v)});
    const aRef=uid('frassets'),aBuild=uid('bfassets'),pRef=uid('frpreview'),prodRef=uid('prodref');

    let p=`// !$*UTF8*$!\n{\n\tarchiveVersion = 1;\n\tclasses = {};\n\tobjectVersion = 56;\n\tobjects = {\n\n`;
    p+=`/* Begin PBXBuildFile section */\n`;
    swf.forEach(f=>{p+=`\t\t${f.bf} = {isa = PBXBuildFile; fileRef = ${f.fr}; };\n`});
    p+=`\t\t${aBuild} = {isa = PBXBuildFile; fileRef = ${aRef}; };\n`;
    p+=`/* End PBXBuildFile section */\n\n`;

    p+=`/* Begin PBXFileReference section */\n`;
    swf.forEach(f=>{p+=`\t\t${f.fr} = {isa = PBXFileReference; lastKnownFileType = sourcecode.swift; path = "${f.name}"; sourceTree = "<group>"; };\n`});
    p+=`\t\t${aRef} = {isa = PBXFileReference; lastKnownFileType = folder.assetcatalog; path = Assets.xcassets; sourceTree = "<group>"; };\n`;
    p+=`\t\t${pRef} = {isa = PBXFileReference; lastKnownFileType = folder.assetcatalog; path = "Preview Assets.xcassets"; sourceTree = "<group>"; };\n`;
    p+=`\t\t${prodRef} = {isa = PBXFileReference; explicitFileType = wrapper.application; includeInIndex = 0; path = "${name}.app"; sourceTree = BUILT_PRODUCTS_DIR; };\n`;
    p+=`/* End PBXFileReference section */\n\n`;

    p+=`/* Begin PBXFrameworksBuildPhase section */\n\t\t${fwPhase} = {isa = PBXFrameworksBuildPhase; buildActionMask = 2147483647; files = (); runOnlyForDeploymentPostprocessing = 0; };\n/* End PBXFrameworksBuildPhase section */\n\n`;

    p+=`/* Begin PBXGroup section */\n`;
    p+=`\t\t${mainGrpId} = { isa = PBXGroup; children = (${srcGrpId},${prodGrpId},); sourceTree = "<group>"; };\n`;
    p+=`\t\t${srcGrpId} = { isa = PBXGroup; children = (${swf.map(f=>f.fr).join(',')},${aRef},${previewGrpId},); path = "${name}"; sourceTree = "<group>"; };\n`;
    p+=`\t\t${prodGrpId} = { isa = PBXGroup; children = (${prodRef},); name = Products; sourceTree = "<group>"; };\n`;
    p+=`\t\t${previewGrpId} = { isa = PBXGroup; children = (${pRef},); path = "Preview Content"; sourceTree = "<group>"; };\n`;
    p+=`/* End PBXGroup section */\n\n`;

    p+=`/* Begin PBXNativeTarget section */\n\t\t${targetId} = { isa = PBXNativeTarget; buildConfigurationList = ${bclTarget}; buildPhases = (${srcPhase},${fwPhase},${resPhase},); buildRules = (); dependencies = (); name = "${name}"; productName = "${name}"; productReference = ${prodRef}; productType = "com.apple.product-type.application"; };\n/* End PBXNativeTarget section */\n\n`;

    p+=`/* Begin PBXProject section */\n\t\t${projId} = { isa = PBXProject; attributes = { BuildIndependentTargetsInParallel = 1; LastSwiftUpdateCheck = 1520; LastUpgradeCheck = 1520; }; buildConfigurationList = ${bclProj}; compatibilityVersion = "Xcode 14.0"; developmentRegion = en; hasScannedForEncodings = 0; knownRegions = (en, Base); mainGroup = ${mainGrpId}; productRefGroup = ${prodGrpId}; projectDirPath = ""; projectRoot = ""; targets = (${targetId},); };\n/* End PBXProject section */\n\n`;

    p+=`/* Begin PBXResourcesBuildPhase section */\n\t\t${resPhase} = { isa = PBXResourcesBuildPhase; buildActionMask = 2147483647; files = (${aBuild},); runOnlyForDeploymentPostprocessing = 0; };\n/* End PBXResourcesBuildPhase section */\n\n`;

    p+=`/* Begin PBXSourcesBuildPhase section */\n\t\t${srcPhase} = { isa = PBXSourcesBuildPhase; buildActionMask = 2147483647; files = (${swf.map(f=>f.bf).join(',')}); runOnlyForDeploymentPostprocessing = 0; };\n/* End PBXSourcesBuildPhase section */\n\n`;

    const bs = `ASSETCATALOG_COMPILER_APPICON_NAME = AppIcon; ASSETCATALOG_COMPILER_GLOBAL_ACCENT_COLOR_NAME = AccentColor; CODE_SIGN_STYLE = Automatic; CURRENT_PROJECT_VERSION = 1; DEVELOPMENT_ASSET_PATHS = "\\"${name}/Preview Content\\""; ENABLE_PREVIEWS = YES; GENERATE_INFOPLIST_FILE = YES; INFOPLIST_KEY_UIApplicationSceneManifest_Generation = YES; INFOPLIST_KEY_UIApplicationSupportsIndirectInputEvents = YES; INFOPLIST_KEY_UILaunchScreen_Generation = YES; INFOPLIST_KEY_UISupportedInterfaceOrientations_iPad = "UIInterfaceOrientationPortrait UIInterfaceOrientationPortraitUpsideDown UIInterfaceOrientationLandscapeLeft UIInterfaceOrientationLandscapeRight"; INFOPLIST_KEY_UISupportedInterfaceOrientations_iPhone = "UIInterfaceOrientationPortrait UIInterfaceOrientationLandscapeLeft UIInterfaceOrientationLandscapeRight"; LD_RUNPATH_SEARCH_PATHS = ("$(inherited)","@executable_path/Frameworks",); MARKETING_VERSION = 1.0; PRODUCT_BUNDLE_IDENTIFIER = "com.appdresser.${name}"; PRODUCT_NAME = "$(TARGET_NAME)"; SWIFT_EMIT_LOC_STRINGS = YES; SWIFT_VERSION = 5.0; TARGETED_DEVICE_FAMILY = "1,2";`;

    p+=`/* Begin XCBuildConfiguration section */\n`;
    p+=`\t\t${cfgDP} = { isa = XCBuildConfiguration; buildSettings = { ALWAYS_SEARCH_USER_PATHS = NO; CLANG_CXX_LANGUAGE_STANDARD = "gnu++20"; COPY_PHASE_STRIP = NO; DEBUG_INFORMATION_FORMAT = dwarf; ENABLE_TESTABILITY = YES; GCC_C_LANGUAGE_STANDARD = gnu17; GCC_DYNAMIC_NO_PIC = NO; GCC_OPTIMIZATION_LEVEL = 0; IPHONEOS_DEPLOYMENT_TARGET = 17.0; MTL_ENABLE_DEBUG_INFO = INCLUDE_SOURCE; ONLY_ACTIVE_ARCH = YES; SDKROOT = iphoneos; SWIFT_ACTIVE_COMPILATION_CONDITIONS = "DEBUG $(inherited)"; SWIFT_OPTIMIZATION_LEVEL = "-Onone"; }; name = Debug; };\n`;
    p+=`\t\t${cfgRP} = { isa = XCBuildConfiguration; buildSettings = { ALWAYS_SEARCH_USER_PATHS = NO; CLANG_CXX_LANGUAGE_STANDARD = "gnu++20"; COPY_PHASE_STRIP = NO; DEBUG_INFORMATION_FORMAT = "dwarf-with-dsym"; ENABLE_NS_ASSERTIONS = NO; GCC_C_LANGUAGE_STANDARD = gnu17; IPHONEOS_DEPLOYMENT_TARGET = 17.0; MTL_ENABLE_DEBUG_INFO = NO; SDKROOT = iphoneos; SWIFT_COMPILATION_MODE = wholemodule; VALIDATE_PRODUCT = YES; }; name = Release; };\n`;
    p+=`\t\t${cfgDT} = { isa = XCBuildConfiguration; buildSettings = { ${bs} }; name = Debug; };\n`;
    p+=`\t\t${cfgRT} = { isa = XCBuildConfiguration; buildSettings = { ${bs} }; name = Release; };\n`;
    p+=`/* End XCBuildConfiguration section */\n\n`;

    p+=`/* Begin XCConfigurationList section */\n`;
    p+=`\t\t${bclProj} = { isa = XCConfigurationList; buildConfigurations = (${cfgDP},${cfgRP},); defaultConfigurationIsVisible = 0; defaultConfigurationName = Release; };\n`;
    p+=`\t\t${bclTarget} = { isa = XCConfigurationList; buildConfigurations = (${cfgDT},${cfgRT},); defaultConfigurationIsVisible = 0; defaultConfigurationName = Release; };\n`;
    p+=`/* End XCConfigurationList section */\n`;
    p+=`\t};\n\trootObject = ${projId};\n}\n`;
    return p;
  }

  return { exportSwift, exportXcode, copyAll, downloadFile };
})();
