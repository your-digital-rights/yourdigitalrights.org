const Regulations = {
  GDPR: {
    displayName: 'GDPR',
    geography: 'European Union',
    longName: 'General Data Protection Regulation',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'DPA',
      longName: 'Data Protection Agency',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Austria',
          countryCode: 'AT',
          email: 'dsb@dsb.gv.at',
          website: 'http://www.dsb.gv.at/',
          chairman: 'Dr Andrea Jelinek'
        },
        {
          name: 'Belgium',
          countryCode: 'BE',
          email: 'contact@apd-gba.be',
          website: 'https://www.autoriteprotectiondonnees.be/',
          chairman: 'Mr David Stevens'
        },
        {
          name: 'Bulgaria',
          countryCode: 'BG',
          email: 'kzld@cpdp.bg',
          website: 'https://www.cpdp.bg/',
          chairman: 'Mr Ventsislav Karadjov'
        },
        {
          name: 'Croatia',
          countryCode: 'HR',
          email: 'azop@azop.hr',
          website: 'http://www.azop.hr/',
          chairman: 'Mr Zdravko Vukić'
        },
        {
          name: 'Cyprus',
          countryCode: 'CY',
          email: 'commissioner@dataprotection.gov.cy',
          website: 'http://www.dataprotection.gov.cy/',
          chairman: 'Ms Irene Loizidou Nikolaidou'
        },
        {
          name: 'Czech Republic',
          countryCode: 'CZ',
          email: 'posta@uoou.cz',
          website: 'http://www.uoou.cz/',
          chairman: 'Mr Jiří KAUCKÝ'
        },
        {
          name: 'Denmark',
          countryCode: 'DK',
          email: 'dt@datatilsynet.dk',
          website: 'http://www.datatilsynet.dk/',
          chairman: 'Ms Cristina Angela GULISANO'
        },
        {
          name: 'Estonia',
          countryCode: 'EE',
          email: 'info@aki.ee',
          website: 'http://www.aki.ee/',
          chairman: 'Ms Pille Lehis'
        },
        {
          name: 'Finland',
          countryCode: 'FI',
          email: 'tietosuoja@om.fi',
          website: 'http://www.tietosuoja.fi/en/',
          chairman: 'Ms Anu Talus'
        },
        {
          name: 'France',
          countryCode: 'FR',
          email: 'inforientation@cnil.fr',
          website: 'http://www.cnil.fr/|https://www.cnil.fr/en/contact-cnil',
          chairman: 'Ms Marie-Laure Denis'
        },
        {
          name: 'Germany',
          countryCode: 'DE',
          email: 'poststelle@bfdi.bund.de',
          website: 'http://www.bfdi.bund.de/',
          chairman: 'Mr Prof. Ulrich Kelber'
        },
        {
          name: 'Greece',
          countryCode: 'GR',
          email: 'contact@dpa.gr',
          website: 'http://www.dpa.gr/',
          chairman: 'Mr Konstantinos Menoudakos'
        },
        {
          name: 'Hungary',
          countryCode: 'HU',
          email: 'privacy@naih.hu',
          website: 'http://www.naih.hu/',
          chairman: 'Dr Attila Péterfalvi'
        },
        {
          name: 'Ireland',
          countryCode: 'IE',
          email: 'info@dataprotection.ie',
          website: 'http://www.dataprotection.ie/',
          chairman: 'Ms Helen Dixon'
        },
        {
          name: 'Italy',
          countryCode: 'IT',
          email: 'segreteria.stanzione@gpdp.it',
          website: 'http://www.garanteprivacy.it/',
          chairman: 'Prof. Pasquale Stanzione'
        },
        {
          name: 'Latvia',
          countryCode: 'LV',
          email: 'pasts@dvi.gov.lv',
          website: 'http://www.dvi.gov.lv/',
          chairman: 'Ms Jekaterina Macuka'
        },
        {
          name: 'Lithuania',
          countryCode: 'LT',
          email: 'ada@ada.lt',
          website: 'https://vdai.lrv.lt/',
          chairman: 'Mr Raimondas Andrijauskas'
        },
        {
          name: 'Luxembourg',
          countryCode: 'LU',
          email: 'info@cnpd.lu',
          website: 'http://www.cnpd.lu/',
          chairman: 'Ms Tine A. Larsen'
        },
        {
          name: 'Malta',
          countryCode: 'MT',
          email: 'idpc.info@idpc.org.mt',
          website: 'http://www.idpc.org.mt/',
          chairman: 'Mr Ian Deguara'
        },
        {
          name: 'Netherlands',
          countryCode: 'NL',
          email: 'privacy@autoriteitpersoonsgegevens.nl',
          website: 'https://autoriteitpersoonsgegevens.nl/',
          chairman: 'Mr Aleid Wolfsen',
          requestFormURL: 'https://autoriteitpersoonsgegevens.nl/nl/meldingsformulier-klachten',
        },
        {
          name: 'Poland',
          countryCode: 'PL',
          email: 'kancelaria@uodo.gov.pl|dwme@uodo.gov.pl',
          website: 'https://uodo.gov.pl/',
          chairman: 'Mr Jan Nowak'
        },
        {
          name: 'Portugal',
          countryCode: 'PT',
          email: 'geral@cnpd.pt',
          website: 'http://www.cnpd.pt/',
          chairman: 'Dr. Filipa CALVÃO'
        },
        {
          name: 'Romania',
          countryCode: 'RO',
          email: 'anspdcp@dataprotection.ro',
          website: 'http://www.dataprotection.ro/',
          chairman: 'Ms Ancuţa Gianina Opre'
        },
        {
          name: 'Slovakia',
          countryCode: 'SK',
          email: 'statny.dozor@pdp.gov.sk',
          website: 'http://www.dataprotection.gov.sk/',
          chairman: ''
        },
        {
          name: 'Slovenia',
          countryCode: 'SI',
          email: 'gp.ip@ip-rs.si',
          website: 'https://www.ip-rs.si/',
          chairman: 'Ms Mojca Prelesnik'
        },
        {
          name: 'Spain',
          countryCode: 'ES',
          email: 'internacional@aepd.es',
          website: 'https://www.aepd.es/',
          chairman: 'Ms María del Mar España Martí'
        },
        {
          name: 'Sweden',
          countryCode: 'SE',
          email: 'imy@imy.se',
          website: 'http://www.imy.se/',
          chairman: 'Ms Lena Lindgren Schelin'
        },
        {
          name: 'Iceland',
          countryCode: 'IS',
          email: 'postur@dpa.is',
          website: 'https://www.personuvernd.is/',
          chairman: 'Ms Helga Þórisdóttir'
        },
        {
          name: 'Liechtenstein',
          countryCode: 'LI',
          email: 'info.dss@llv.li',
          website: 'https://www.datenschutzstelle.li/',
          chairman: 'Dr Marie-Louise Gächter'
        },
        {
          name: 'Norway',
          countryCode: 'NO',
          email: 'postkasse@datatilsynet.no',
          website: 'https://www.datatilsynet.no/',
          chairman: 'Mr Bjørn Erik Thon'
        }
      ],
    },
    regulationURL: 'https://edpb.europa.eu/about-edpb/about-edpb/members_en',
    requestTypes: {
      DELETION: {
        name: 'erasure',
        article: 'Article 17',
        exceptionURL: 'https://ico.org.uk/your-data-matters/your-right-to-get-your-data-deleted/',
      },
      ACCESS: {
        name: 'SAR',
        article: 'Article 15',       
      }
    }
  },
  GDPRUK: {
    displayName: 'DPA',
    geography: 'UK',
    longName: 'Data Protection Act',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'ICO',
      longName: "Information Commissioner's Office",
      defaultAction: 'email',
      geographies: [
        {
          name: 'United Kingdom',
          countryCode: 'UK',
          email: 'icocasework@ico.org.uk',
          website: 'https://ico.org.uk/',
          chairman: 'John Edwards'
        },
      ],      
    },
    regulationURL: 'https://publications.parliament.uk/pa/bills/lbill/2017-2019/0066/lbill_2017-20190066_en_1.htm',
    requestTypes: {
      DELETION: {
        name: 'erasure',
        article: 'Article 45',  
        exceptionURL: 'https://ico.org.uk/your-data-matters/your-right-to-get-your-data-deleted/',          
      },
      ACCESS: {
        name: 'access',
        article: 'Article 43',       
      }
    }
  },
  CCPA: {
    displayName: 'CCPA',
    geography: 'California',
    longName: 'California Consumer Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'CA AG',
      longName: 'California Privacy Protection Agency',
      requestFormURL: 'https://cppa.ca.gov/webapplications/complaint',
      defaultAction: 'email',
      geographies: [
        {
          name: 'California',
          countryCode: 'CA',
          email: 'info@cppa.ca.gov',
          website: 'https://cppa.ca.gov/',
          chairman: 'Rob Bonta'
        },
      ],
    },
    regulationURL: 'https://www.oag.ca.gov/contact/consumer-complaint-against-business-or-company',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 1798.105',          
        exceptionURL: 'https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1798.105.&lawCode=CIV',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 1798.110',        
      }
    } 
  },
  LGPD: {
    displayName: 'LGPD',
    geography: 'Brasil',
    longName: 'Lei Geral de Proteção de Dados Pessoais',
    timeLimit: 15,
    escalation_timeLimit: 30,
    dpa: {
      shortName: 'ANPD',
      longName: 'Autoridade Nacional de Proteção de Dados',
      requestFormURL: 'https://www.gov.br/secretariageral/pt-br/sei-peticionamento-eletronico',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Brasil',
          countryCode: 'BR',
          email: 'encarregado@anpd.gov.br',
          website: 'https://www.gov.br/anpd/pt-br',
          chairman: 'Thiago Guimaraes Moraes'
        },
      ],
    },
    regulationURL: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm',
    requestTypes: {
      DELETION: {
        name: 'eliminação',
        article: 'Artigo 18',          
        exceptionURL: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm',
      },
      ACCESS: {
        name: 'acesso',
        article: 'Artigo 18',        
      }
    }
  },
  VCDPA: {
    displayName: 'VCDPA',
    geography: 'Virginia',
    longName: 'Virginia Consumer Data Protection Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'VA AG',
      longName: 'Attorney General of Virginia',
      requestFormURL: 'https://www.oag.state.va.us/consumercomplaintform/form/start',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Virginia',
          countryCode: 'VA',
          email: 'mailoag@oag.state.va.us',
          website: 'https://www.oag.state.va.us/consumer-protection/index.php',
          chairman: 'Jason Miyares'
        },
      ],
    },
    regulationURL: 'https://law.lis.virginia.gov/vacode/title59.1/chapter53/',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 59.1-577(A)(3)',          
        exceptionURL: 'https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 59.1-577(A)(1)',        
      }
    } 
  },
  PIPEDA: {
    displayName: 'PIPEDA',
    geography: 'Canada',
    longName: 'Personal Information Protection and Electronic Documents Act',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'OPC',
      longName: 'Office of the Privacy Commissioner of Canada',
      requestFormURL: 'https://plainte-complaint.priv.gc.ca/en/register-pipeda',
      defaultAction: 'form',
      geographies: [
        {
          name: 'Canada',
          countryCode: 'CA',
          email: 'info@priv.gc.ca',
          website: 'https://www.priv.gc.ca/en/contact-the-opc/',
        },
      ],
    },
    regulationURL: 'https://laws-lois.justice.gc.ca/eng/acts/P-8.6/page-1.html',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Schedule 1, Principle 9',          
        exceptionURL: 'https://laws-lois.justice.gc.ca/eng/acts/P-8.6/page-7.html#h-417659',
      },
      ACCESS: {
        name: 'access',
        article: 'Schedule 1, Principle 9',        
      }
    } 
  },  
  APPI: {
    displayName: 'APPI',
    geography: '日本',
    longName: '個人情報の保護に関する法律',
    timeLimit: 14,
    escalation_timeLimit: 28,
    dpa: {
      shortName: '委員会',
      longName: '個人情報保護委員会',
      requestFormURL: 'https://www.ppc.go.jp/personalinfo/pipldial/',
      phoneNumber: '03-6457-9849',
      defaultAction: 'phone',
      geographies: [
        {
          name: 'Japan',
          countryCode: 'JP',
          email: '',
          website: 'https://www.ppc.go.jp/',
        },
      ],
    },
    regulationURL: 'https://elaws.e-gov.go.jp/document?lawid=415AC0000000057',
    requestTypes: {
      DELETION: {
        name: '利用停止等請求',
        article: '第三十条',          
        exceptionURL: 'https://elaws.e-gov.go.jp/document?lawid=415CO0000000507',
      },
      ACCESS: {
        name: '開示請求',
        article: '第二十八条',        
      }
    } 
  },  
  CPA: {
    displayName: 'CPA',
    geography: 'Colorado',
    longName: 'Colorado Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'CO AG',
      longName: 'Attorney General of Colorado',
      requestFormURL: 'https://complaints.coag.gov/s/contact-us',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Colorado',
          countryCode: 'CO',
          email: 'attorney.general@coag.gov',
          website: 'https://coag.gov/',
          chairman: 'Phil Weiser'
        },
      ],
    },
    regulationURL: 'https://leg.colorado.gov/bills/sb21-190',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Subsection (1)(a)(IV)(C)(d)',          
        exceptionURL: 'https://leg.colorado.gov/sites/default/files/2021a_190_signed.pdf',
      },
      ACCESS: {
        name: 'access',
        article: 'Subsection (1)(a)(IV)(C)(b)',        
      }
    } 
  }, 
  CTDPA: {
    displayName: 'CTDPA',
    geography: 'Connecticut',
    longName: 'Connecticut Data Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'CT AG',
      longName: 'Attorney General of Connecticut',
      requestFormURL: 'https://www.dir.ct.gov/ag/complaint/e-complaint.aspx',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Connecticut',
          countryCode: 'CT',
          email: 'attorney.general@ct.gov',
          website: 'https://portal.ct.gov/AG',
          chairman: 'William Tong'
        },
      ],
    },
    regulationURL: 'https://www.cga.ct.gov/asp/cgabillstatus/cgabillstatus.asp?selBillType=Bill&bill_num=SB00006&which_year=2022',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 4.3',          
        exceptionURL: 'https://www.cga.ct.gov/asp/cgabillstatus/cgabillstatus.asp?selBillType=Bill&bill_num=SB00006&which_year=2022',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 4.1',        
      }
    } 
  }, 
  UCPA: {
    displayName: 'UCPA',
    geography: 'Utah',
    longName: 'Utah Consumer Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'UT AG',
      longName: 'Attorney General of Utah',
      requestFormURL: 'https://www.attorneygeneral.utah.gov/contact/complaint-form/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Utah',
          countryCode: 'UT',
          email: 'uag@agutah.gov',
          website: 'https://www.attorneygeneral.utah.gov/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://le.utah.gov/~2022/bills/static/SB0227.html',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 13-61-201',          
        exceptionURL: 'https://le.utah.gov/~2022/bills/static/SB0227.html',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 13-61-304',        
      }
    } 
  }, 
  TDPSA: {
    displayName: 'TDPSA',
    geography: 'Texas',
    longName: 'Texas Data Privacy and Security Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'TX AG',
      longName: 'Attorney General of Texas',
      requestFormURL: 'https://oag.my.salesforce-sites.com/CPDOnlineForm',
      defaultAction: 'form',
      geographies: [
        {
          name: 'Texas',
          countryCode: 'TX',
          email: '',
          website: 'https://www.texasattorneygeneral.gov/consumer-protection',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://capitol.texas.gov/BillLookup/Text.aspx?LegSess=88R&Bill=HB4',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 541.051.A.b.3',          
        exceptionURL: 'https://capitol.texas.gov/tlodocs/88R/billtext/html/HB00004F.htm',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 541.051.A.b.4',        
      }
    } 
  }, 
  OPCA: {
    displayName: 'OPCA',
    geography: 'Oregon',
    longName: 'Oregon Consumer Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'OR AG',
      longName: 'Attorney General of Oregon',
      requestFormURL: 'https://justice.oregon.gov/consumercomplaints/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Oregon',
          countryCode: 'OR',
          email: 'help@oregonconsumer.gov',
          website: 'https://www.doj.state.or.us/oregon-department-of-justice/office-of-the-attorney-general/office-of-the-attorney-general/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB619/Enrolled',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 3.1.c',          
        exceptionURL: 'https://olis.oregonlegislature.gov/liz/2023R1/Downloads/PublicTestimonyDocument/59856',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 3.1.a',        
      }
    } 
  }, 

  FDBR: {
    displayName: 'FDBR',
    geography: 'Florida',
    longName: 'Florida Digital Bill of Rights',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'FL AG',
      longName: 'Attorney General of Florida',
      requestFormURL: 'https://legacy.myfloridalegal.com/Contact.nsf/DBOR?OpenForm',
      defaultAction: 'form',
      geographies: [
        {
          name: 'Florida',
          countryCode: 'FL',
          email: 'oag.civil.eserve@myfloridalegal.com',
          website: 'myfloridalegal.com',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://www.flsenate.gov/Session/Bill/2023/262/BillText/er/HTML',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 501.705 2c',          
        exceptionURL: 'https://www.flsenate.gov/Session/Bill/2023/262/BillText/er/HTML',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 501.705 2a',        
      }
    } 
  }, 

  DPDPA: {
    displayName: 'DPDPA',
    geography: 'India',
    longName: 'Digital Personal Data Protection Act',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'DPBI',
      longName: 'Data Protection Board of India',
      requestFormURL: 'https://pgportal.gov.in/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'India',
          countryCode: 'IN',
          email: 'grievance-it@meity.gov.in',
          website: 'https://www.meity.gov.in/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://dpdpa.in/',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 12',          
        exceptionURL: 'https://www.meity.gov.in/writereaddata/files/Digital%20Personal%20Data%20Protection%20Act%202023.pdf',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 11',        
      }
    } 
  }, 

  FADP: {
    displayName: 'FADP',
    geography: 'Switzerland',
    longName: 'Federal Act on Data Protection',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'FDPIC',
      longName: 'Federal Data Protection Commissioner',
      requestFormURL: 'https://www.edoeb.admin.ch/edoeb/de/home/deredoeb/kontakt/anzeigeformular_betroffene.html',
      defaultAction: 'form',
      geographies: [
        {
          name: 'Switzerland',
          countryCode: 'CH',
          email: '',
          website: 'https://www.edoeb.admin.ch/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://www.fedlex.admin.ch/eli/fga/2020/1998/it',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Article 32',          
        exceptionURL: 'https://www.fedlex.admin.ch/eli/fga/2020/1998/it',
      },
      ACCESS: {
        name: 'access',
        article: 'Article 25',        
      }
    } 
  },   

  MTCDPA: {
    displayName: 'MTCDPA',
    geography: 'Montana',
    longName: 'Montana Consumer Data Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'MT AG',
      longName: 'Attorney General of Montana',
      requestFormURL: 'https://app.doj.mt.gov/OCPPortal/?q=node/395/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Montana',
          countryCode: 'MT',
          email: 'contactocp@mt.gov',
          website: 'https://dojmt.gov',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://leg.mt.gov/bills/2023/billpdf/SB0384.pdf',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 5.1d',          
        exceptionURL: 'https://leg.mt.gov/bills/2023/billpdf/SB0384.pdf',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 5.1a',        
      }
    } 
  }, 

  ICDPA : {
    displayName: 'ICDPA',
    geography: 'Iowa',
    longName: 'Iowa Consumer Data Protection Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'IA AG',
      longName: 'Attorney General of Iowa',
      requestFormURL: 'https://www.iowaattorneygeneral.gov/for-consumers/file-a-consumer-complaint',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Iowa',
          countryCode: 'IA',
          email: 'consumer@ag.iowa.gov',
          website: 'ag.iowa.gov',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://www.legis.iowa.gov/docs/publications/LGE/90/SF262.pdf',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 715D.3 1.b',          
        exceptionURL: 'https://www.legis.iowa.gov/docs/publications/LGE/90/SF262.pdf',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 715D.3 1.c',        
      }
    } 
  }, 


  DPDP: {
    displayName: 'DPDP',
    geography: 'Delaware',
    longName: 'Delaware Personal Data Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'DE AG',
      longName: 'Attorney General of Delaware',
      requestFormURL: 'https://attorneygeneral.delaware.gov/fraud/cmu/complaint/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Delaware',
          countryCode: 'DE',
          email: 'consumer.protection@delaware.gov',
          website: 'https://attorneygeneral.delaware.gov',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://legis.delaware.gov/json/BillDetail/GenerateHtmlDocumentEngrossment?engrossmentId=35877&docTypeId=6',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: '§ 12D-104 a.3',          
        exceptionURL: 'https://attorneygeneral.delaware.gov/fraud/personal-data-privacy-portal/frequently-asked-questions/',
      },
      ACCESS: {
        name: 'access',
        article: '§ 12D-104 a.4',      
      }
    } 
  }, 

  NHDPA: {
    displayName: 'NHDPA',
    geography: 'New Hampshire',
    longName: 'New Hampshire Data Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'NH AG',
      longName: 'Attorney General of New Hampshire',
      requestFormURL: 'https://app.doj.mt.gov/OCPPortal/?q=node/395/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'New Hampshire',
          countryCode: 'NH',
          email: 'CPB-DOJ@doj.nh.gov',
          website: 'https://www.doj.nh.gov/index.htm',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://www.gencourt.state.nh.us/rsa/html/LII/507-H/507-H-mrg.htm',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 507-H:4 1.c',          
        exceptionURL: 'https://www.gencourt.state.nh.us/rsa/html/LII/507-H/507-H-mrg.htm',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 507-H:4 1.d',        
      }
    } 
  }, 

  NDPA: {
    displayName: 'NDPA',
    geography: 'Nebraska',
    longName: 'Nebraska Data Privacy Act',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'NE AG',
      longName: 'Attorney General of Nebraska',
      requestFormURL: 'https://www.nebraska.gov/apps-ago-complaints/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'Nebraska',
          countryCode: 'NE',
          email: 'ago.info.help@nebraska.gov',
          website: 'https://ago.nebraska.gov/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://nebraskalegislature.gov/FloorDocs/108/PDF/Slip/LB1074.pdf',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 7.2.c',          
        exceptionURL: 'https://nebraskalegislature.gov/FloorDocs/108/PDF/Slip/LB1074.pdf',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 7.2.d',        
      }
    } 
  }, 

  NJDPL: {
    displayName: 'NJDPL',
    geography: 'New Jersey',
    longName: 'New Jersey Data Privacy Law',
    timeLimit: 45,
    escalation_timeLimit: 90,
    dpa: {
      shortName: 'NJ AG',
      longName: 'Attorney General of New Jersey',
      requestFormURL: 'https://njconsumeraffairs.nj.gov/file-a-complaint/',
      defaultAction: 'email',
      geographies: [
        {
          name: 'New Jersey',
          countryCode: 'NJ',
          email: 'askconsumeraffairs@dca.njoag.gov',
          website: 'https://www.njoag.gov/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'https://pub.njleg.state.nj.us/Bills/2022/S0500/332_R6.PDF',
    requestTypes: {
      DELETION: {
        name: 'deletion',
        article: 'Section 7.a.3',          
        exceptionURL: 'https://www.njconsumeraffairs.gov/ocp/Pages/NJ-Data-Privacy-Law-FAQ.aspx',
      },
      ACCESS: {
        name: 'access',
        article: 'Section 7.a.4',        
      }
    } 
  }, 

  PIPL: {
    displayName: 'PIPL',
    geography: '中国',
    longName: '个人信息保护法',
    timeLimit: 30,
    escalation_timeLimit: 60,
    dpa: {
      shortName: 'CAC',
      longName: '国家互联网信息办公室',
      requestFormURL: 'https://www.12377.cn/qql/qqljb.html',
      defaultAction: 'email',
      geographies: [
        {
          name: '中国',
          countryCode: 'CN',
          email: 'jubao@12377.cn',
          website: 'https://www.12377.cn/',
          chairman: ''
        },
      ],
    },
    regulationURL: 'http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html',
    requestTypes: {
      DELETION: {
        name: '删除',
        article: '第47条',          
        exceptionURL: 'http://www.npc.gov.cn/npc/c2/c30834/202108/t20210820_313088.html',
      },
      ACCESS: {
        name: '审查和复制',
        article: '第45条',        
      }
    } 
  }, 

  "POPIA": {
    "displayName": "POPIA",
    "geography": "South Africa",
    "longName": "Protection of Personal Information Act",
    "timeLimit": 30,
    "escalation_timeLimit": 60,
    "dpa": {
      "shortName": "IR",
      "longName": "Information Regulator",
      "requestFormURL": "https://inforegulator.org.za/popia/",
      "defaultAction": "email",
      "geographies": [
        {
          "name": "South Africa",
          "countryCode": "ZA",
          "email": "PAIAComplaints@inforegulator.org.za",
          "website": "https://inforegulator.org.za",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "Section 24",
        "exceptionURL": "https://popia.co.za/section-6-exclusions/"
      },
      "ACCESS": {
        "name": "access",
        "article": "Section 23"
      }
    }
  },

  "TIPA": {
    "displayName": "TIPA",
    "geography": "Tennessee",
    "longName": "Tennessee Information Protection Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "TN AG",
      "longName": "Attorney General of Tennessee",
      "requestFormURL": "https://www.tn.gov/attorneygeneral/working-for-tennessee/consumer/file-a-complaint.html",
      "defaultAction": "email",
      "geographies": [
        {
          "name": "Tennessee",
          "countryCode": "TN",
          "email": "consumer.affairs@ag.tn.gov",
          "website": "https://www.tn.gov/attorneygeneral.html",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://www.capitol.tn.gov/Bills/113/Bill/HB1181.pdf",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "Section 47‑18‑3203(a)(2)(C)",
        "exceptionURL": "https://www.capitol.tn.gov/Bills/113/Bill/HB1181.pdf"
      },
      "ACCESS": {
        "name": "access",
        "article": "Section 47‑18‑3203(a)(2)(A)"
      }
    }
  },

  "MCDPA": {
    "displayName": "MCDPA",
    "geography": "Minnesota",
    "longName": "Minnesota Consumer Data Privacy Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "MN AG",
      "longName": "Attorney General of Minnesota",
      "requestFormURL": "https://www.ag.state.mn.us/office/complaint.asp",
      "defaultAction": "form",
      "geographies": [
        {
          "name": "Minnesota",
          "countryCode": "MN",
          "email": '',
          "website": "https://www.ag.state.mn.us/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://www.revisor.mn.gov/bills/text.php?number=SF2915&version=latest&session_year=2023&session_number=0",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "Section 6.325O(1)(d)",
        "exceptionURL": "https://www.revisor.mn.gov/bills/text.php?number=SF2915&version=latest&session_year=2023&session_number=0"
      },
      "ACCESS": {
        "name": "access",
        "article": "Section 6.325O(1)(b)"
      }
    }
  },

  "PDPL": {
    "displayName": "PDPL",
    "geography": "Jordan",
    "longName": "Personal Data Protection Law",
    "timeLimit": 30,
    "escalation_timeLimit": 60,
    "dpa": {
      "shortName": "PDPC",
      "longName": "Personal Data Protection Council",
      "requestFormURL": "https://jordan.gov.jo/en/custompages/onyourservice",
      "defaultAction": "email",
      "geographies": [
        {
          "name": "Jordan",
          "countryCode": "JO",
          "email": "modee@modee.gov.jo",
          "website": "https://www.modee.gov.jo/EN/Pages/Personal_Data_Protection_Council",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://www.modee.gov.jo/ebv4.0/root_storage/en/eb_list_page/pdpl.pdf",
    "requestTypes": {
      "DELETION": {
        "name": "erasure",
        "article": "Article 4 (B)(5)",
        "exceptionURL": "https://www.modee.gov.jo/ebv4.0/root_storage/en/eb_list_page/pdpl.pdf"
      },
      "ACCESS": {
        "name": "access",
        "article": "Article 4 (B)(1)"
      }
    }
  },
  
  "PDPA": {
    "displayName": "PDPA",
    "geography": "Thailand",
    "longName": "Personal Data Protection Act",
    "timeLimit": 30,
    "escalation_timeLimit": 60,
    "dpa": {
      "shortName": "PDPC",
      "longName": "Personal Data Protection Committee",
      "requestFormURL": "https://complaint.pdpc.or.th/",
      "defaultAction": "email",
      "geographies": [
        {
          "name": "Thailand",
          "countryCode": "TH",
          "email": "saraban@pdpc.or.th",
          "website": "https://www.pdpc.or.th/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://mdes.go.th/law/detail/3577-Personal-Data-Protection-Act-B-E--2562--2019-",
    "requestTypes": {
      "DELETION": {
        "name": "erasure",
        "article": "Section 33",
        "exceptionURL": "https://pdpathailand.com/pdpa/content_eng/article4_eng.php"
      },
      "ACCESS": {
        "name": "access",
        "article": "Section 30"
      }
    }
  },
  "MODPA": {
    "displayName": "MODPA",
    "geography": "Maryland",
    "longName": "Maryland Online Data Privacy Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "MD AG",
      "longName": "Attorney General of Maryland",
      "requestFormURL": "https://www.marylandattorneygeneral.gov/Pages/CPD/Complaint.aspx",
      "defaultAction": "form",
      "geographies": [
        {
          "name": "Maryland",
          "countryCode": "MD",
          "email": "consumer@oag.state.md.us",
          "website": "https://www.marylandattorneygeneral.gov/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://mgaleg.maryland.gov/2024RS/Chapters_noln/CH_454_hb0567e.pdf",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "§ 14-4605(b)(4)",
        "exceptionURL": "https://mgaleg.maryland.gov/2024RS/Chapters_noln/CH_454_hb0567e.pdf"
      },
      "ACCESS": {
        "name": "access",
        "article": "§ 14-4605(b)(1)"
      }
    }
  },
  "ICDP": {
    "displayName": "ICDP",
    "geography": "Indiana",
    "longName": "Indiana Consumer Data Protection Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "IN AG",
      "longName": "Attorney General of Indiana",
      "requestFormURL": "https://www.in.gov/attorneygeneral/consumer-protection-division/file-a-complaint/",
      "defaultAction": "form",
      "geographies": [
        {
          "name": "Indiana",
          "countryCode": "IN",
          "email": "",
          "website": "https://www.in.gov/attorneygeneral/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://iga.in.gov/legislative/2023/bills/senate/5/details",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "§ 24-15-7-1(3)",        
        "exceptionURL": "https://iga.in.gov/ic/2024/Title_24/Article_15.pdf"
      },
      "ACCESS": {
        "name": "access",
        "article": "§ 24-15-7-1(1)"
      }
    }
  },
  "KCDPA": {
    "displayName": "KCDPA",
    "geography": "Kentucky",
    "longName": "Kentucky Consumer Data Protection Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "KY AG",
      "longName": "Attorney General of Kentucky",
      "requestFormURL": "https://ag.ky.gov/Resources/Consumer-Resources/Consumers/Pages/Consumer-Complaints.aspx",
      "defaultAction": "form",
      "geographies": [
        {
          "name": "Kentucky",
          "countryCode": "KY",
          "email": "",
          "website": "https://ag.ky.gov/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://apps.legislature.ky.gov/law/acts/24RS/documents/0072.pdf",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "§ 2(1)(c)",                
        "exceptionURL": "https://apps.legislature.ky.gov/law/acts/24RS/documents/0072.pdf"
      },
      "ACCESS": {
        "name": "access",
        "article": "§ 2(1)(a)"
      }
    }
  },
  "RIDTPPA": {
    "displayName": "RIDTPPA",
    "geography": "Rhode Island",
    "longName": "Rhode Island Data Transparency and Privacy Protection Act",
    "timeLimit": 45,
    "escalation_timeLimit": 90,
    "dpa": {
      "shortName": "RI AG",
      "longName": "Attorney General of Rhode Island",
      "requestFormURL": "https://riag.ri.gov/forms/consumer-complaint",
      "defaultAction": "form",
      "geographies": [
        {
          "name": "Rhode Island",
          "countryCode": "RI",
          "email": "consumers@riag.ri.gov",
          "website": "https://riag.ri.gov/",
          "chairman": ""
        }
      ]
    },
    "regulationURL": "https://webserver.rilegislature.gov/BillText24/HouseText24/H7787A.htm",
    "requestTypes": {
      "DELETION": {
        "name": "deletion",
        "article": "§ 6-48.1-5(4)",                        
        "exceptionURL": "https://webserver.rilegislature.gov/BillText24/HouseText24/H7787A.htm"
      },
      "ACCESS": {
        "name": "access",
        "article": "§ 6-48.1-5(1)"
      }
    }
  }  
};

export default Regulations;


