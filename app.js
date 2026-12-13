(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value2) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value: value2 }) : obj[key] = value2;
  var __publicField = (obj, key, value2) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value2);

  // node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move, suffix, nag, comment, variations) {
    const node2 = { move, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent = root;
    for (const child of rest) {
      if (child !== null) {
        parent.variations = [child, ...child.variations];
        child.variations = [];
        parent = child;
      }
    }
    return root;
  }
  function pgn(headers, game2) {
    if (game2.marker && game2.marker.comment) {
      let node2 = game2.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game2.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game2.root,
      result: (game2.marker && game2.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self, peg$SyntaxError.prototype);
    }
    self.expected = expected;
    self.found = found;
    self.location = location2;
    self.name = "SyntaxError";
    return self;
  }
  peg$subclass(peg$SyntaxError, Error);
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  peg$SyntaxError.prototype.format = function(sources) {
    var str = "Error: " + this.message;
    if (this.location) {
      var src = null;
      var k;
      for (k = 0; k < sources.length; k++) {
        if (sources[k].source === this.location.source) {
          src = sources[k].text.split(/\r\n|\n|\r/g);
          break;
        }
      }
      var s = this.location.start;
      var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
      var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
      if (src) {
        var e = this.location.end;
        var filler = peg$padEnd("", offset_s.line.toString().length, " ");
        var line = src[s.line - 1];
        var last2 = s.line === e.line ? e.column : line.length + 1;
        var hatLen = last2 - s.column || 1;
        str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
      } else {
        str += "\n at " + loc;
      }
    }
    return str;
  };
  peg$SyntaxError.buildMessage = function(expected, found) {
    var DESCRIBE_EXPECTATION_FNS = {
      literal: function(expectation) {
        return '"' + literalEscape(expectation.text) + '"';
      },
      class: function(expectation) {
        var escapedParts = expectation.parts.map(function(part) {
          return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
        });
        return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
      },
      any: function() {
        return "any character";
      },
      end: function() {
        return "end of input";
      },
      other: function(expectation) {
        return expectation.description;
      }
    };
    function hex(ch) {
      return ch.charCodeAt(0).toString(16).toUpperCase();
    }
    function literalEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function classEscape(s) {
      return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
        return "\\x0" + hex(ch);
      }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
        return "\\x" + hex(ch);
      });
    }
    function describeExpectation(expectation) {
      return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
    }
    function describeExpected(expected2) {
      var descriptions = expected2.map(describeExpectation);
      var i, j;
      descriptions.sort();
      if (descriptions.length > 0) {
        for (i = 1, j = 1; i < descriptions.length; i++) {
          if (descriptions[i - 1] !== descriptions[i]) {
            descriptions[j] = descriptions[i];
            j++;
          }
        }
        descriptions.length = j;
      }
      switch (descriptions.length) {
        case 1:
          return descriptions[0];
        case 2:
          return descriptions[0] + " or " + descriptions[1];
        default:
          return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
      }
    }
    function describeFound(found2) {
      return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
    }
    return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
  };
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game2) {
      return pgn(headers, game2);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line) {
      return line;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text, ignoreCase) {
      return { type: "literal", text, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  var MASK64 = 0xffffffffffffffffn;
  function rotl(x, k) {
    return (x << k | x >> 64n - k) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  var rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
  var PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
  var EP_KEYS = Array.from({ length: 8 }, () => rand());
  var CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
  var SIDE_KEY = rand();
  var WHITE = "w";
  var BLACK = "b";
  var PAWN = "p";
  var KNIGHT = "n";
  var BISHOP = "b";
  var ROOK = "r";
  var QUEEN = "q";
  var KING = "k";
  var DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var Move = class {
    constructor(chess, internal) {
      __publicField(this, "color");
      __publicField(this, "from");
      __publicField(this, "to");
      __publicField(this, "piece");
      __publicField(this, "captured");
      __publicField(this, "promotion");
      /**
       * @deprecated This field is deprecated and will be removed in version 2.0.0.
       * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
       * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
       * `isBigPawn`
       */
      __publicField(this, "flags");
      __publicField(this, "san");
      __publicField(this, "lan");
      __publicField(this, "before");
      __publicField(this, "after");
      const { color, piece, from, to, flags, captured, promotion } = internal;
      const fromAlgebraic = algebraic(from);
      const toAlgebraic = algebraic(to);
      this.color = color;
      this.piece = piece;
      this.from = fromAlgebraic;
      this.to = toAlgebraic;
      this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
      this.lan = fromAlgebraic + toAlgebraic;
      this.before = chess.fen();
      chess["_makeMove"](internal);
      this.after = chess.fen();
      chess["_undoMove"]();
      this.flags = "";
      for (const flag in BITS) {
        if (BITS[flag] & flags) {
          this.flags += FLAGS[flag];
        }
      }
      if (captured) {
        this.captured = captured;
      }
      if (promotion) {
        this.promotion = promotion;
        this.lan += promotion;
      }
    }
    isCapture() {
      return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
    }
    isPromotion() {
      return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
    }
    isEnPassant() {
      return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
    }
    isKingsideCastle() {
      return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
    }
    isQueensideCastle() {
      return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
    }
    isBigPawn() {
      return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
    }
  };
  var EMPTY = -1;
  var FLAGS = {
    NORMAL: "n",
    CAPTURE: "c",
    BIG_PAWN: "b",
    EP_CAPTURE: "e",
    PROMOTION: "p",
    KSIDE_CASTLE: "k",
    QSIDE_CASTLE: "q",
    NULL_MOVE: "-"
  };
  var BITS = {
    NORMAL: 1,
    CAPTURE: 2,
    BIG_PAWN: 4,
    EP_CAPTURE: 8,
    PROMOTION: 16,
    KSIDE_CASTLE: 32,
    QSIDE_CASTLE: 64,
    NULL_MOVE: 128
  };
  var SEVEN_TAG_ROSTER = {
    Event: "?",
    Site: "?",
    Date: "????.??.??",
    Round: "?",
    White: "?",
    Black: "?",
    Result: "*"
  };
  var SUPLEMENTAL_TAGS = {
    WhiteTitle: null,
    BlackTitle: null,
    WhiteElo: null,
    BlackElo: null,
    WhiteUSCF: null,
    BlackUSCF: null,
    WhiteNA: null,
    BlackNA: null,
    WhiteType: null,
    BlackType: null,
    EventDate: null,
    EventSponsor: null,
    Section: null,
    Stage: null,
    Board: null,
    Opening: null,
    Variation: null,
    SubVariation: null,
    ECO: null,
    NIC: null,
    Time: null,
    UTCTime: null,
    UTCDate: null,
    TimeControl: null,
    SetUp: null,
    FEN: null,
    Termination: null,
    Annotator: null,
    Mode: null,
    PlyCount: null
  };
  var HEADER_TEMPLATE = {
    ...SEVEN_TAG_ROSTER,
    ...SUPLEMENTAL_TAGS
  };
  var Ox88 = {
    a8: 0,
    b8: 1,
    c8: 2,
    d8: 3,
    e8: 4,
    f8: 5,
    g8: 6,
    h8: 7,
    a7: 16,
    b7: 17,
    c7: 18,
    d7: 19,
    e7: 20,
    f7: 21,
    g7: 22,
    h7: 23,
    a6: 32,
    b6: 33,
    c6: 34,
    d6: 35,
    e6: 36,
    f6: 37,
    g6: 38,
    h6: 39,
    a5: 48,
    b5: 49,
    c5: 50,
    d5: 51,
    e5: 52,
    f5: 53,
    g5: 54,
    h5: 55,
    a4: 64,
    b4: 65,
    c4: 66,
    d4: 67,
    e4: 68,
    f4: 69,
    g4: 70,
    h4: 71,
    a3: 80,
    b3: 81,
    c3: 82,
    d3: 83,
    e3: 84,
    f3: 85,
    g3: 86,
    h3: 87,
    a2: 96,
    b2: 97,
    c2: 98,
    d2: 99,
    e2: 100,
    f2: 101,
    g2: 102,
    h2: 103,
    a1: 112,
    b1: 113,
    c1: 114,
    d1: 115,
    e1: 116,
    f1: 117,
    g1: 118,
    h1: 119
  };
  var PAWN_OFFSETS = {
    b: [16, 32, 17, 15],
    w: [-16, -32, -17, -15]
  };
  var PIECE_OFFSETS = {
    n: [-18, -33, -31, -14, 18, 33, 31, 14],
    b: [-17, -15, 17, 15],
    r: [-16, 1, 16, -1],
    q: [-17, -16, -15, 1, 17, 16, 15, -1],
    k: [-17, -16, -15, 1, 17, 16, 15, -1]
  };
  var ATTACKS = [
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    24,
    24,
    24,
    24,
    24,
    56,
    0,
    56,
    24,
    24,
    24,
    24,
    24,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    2,
    53,
    56,
    53,
    2,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    2,
    24,
    2,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    24,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    20,
    0,
    0,
    20,
    0,
    0,
    0,
    0,
    0,
    0,
    24,
    0,
    0,
    0,
    0,
    0,
    0,
    20
  ];
  var RAYS = [
    17,
    0,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    0,
    16,
    0,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    0,
    16,
    0,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    0,
    16,
    0,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    17,
    16,
    15,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    0,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    -1,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    -16,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    -16,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    -16,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    -17,
    0,
    0,
    -15,
    0,
    0,
    0,
    0,
    0,
    0,
    -16,
    0,
    0,
    0,
    0,
    0,
    0,
    -17
  ];
  var PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
  var SYMBOLS = "pnbrqkPNBRQK";
  var PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
  var RANK_1 = 7;
  var RANK_2 = 6;
  var RANK_7 = 1;
  var RANK_8 = 0;
  var SIDES = {
    [KING]: BITS.KSIDE_CASTLE,
    [QUEEN]: BITS.QSIDE_CASTLE
  };
  var ROOKS = {
    w: [
      { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
    ],
    b: [
      { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
      { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
    ]
  };
  var SECOND_RANK = { b: RANK_7, w: RANK_2 };
  var SAN_NULLMOVE = "--";
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c) {
    return "0123456789".indexOf(c) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k = 0; k < rows[i].length; k++) {
        if (isDigit(rows[i][k])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move, moves) {
    const from = move.from;
    const to = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move) {
    return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var Chess = class {
    constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
      __publicField(this, "_board", new Array(128));
      __publicField(this, "_turn", WHITE);
      __publicField(this, "_header", {});
      __publicField(this, "_kings", { w: EMPTY, b: EMPTY });
      __publicField(this, "_epSquare", -1);
      __publicField(this, "_halfMoves", 0);
      __publicField(this, "_moveNumber", 0);
      __publicField(this, "_history", []);
      __publicField(this, "_comments", {});
      __publicField(this, "_castling", { w: 0, b: 0 });
      __publicField(this, "_hash", 0n);
      // tracks number of times a position has been seen for repetition checking
      __publicField(this, "_positionCount", /* @__PURE__ */ new Map());
      this.load(fen, { skipValidation });
    }
    clear({ preserveHeaders = false } = {}) {
      this._board = new Array(128);
      this._kings = { w: EMPTY, b: EMPTY };
      this._turn = WHITE;
      this._castling = { w: 0, b: 0 };
      this._epSquare = EMPTY;
      this._halfMoves = 0;
      this._moveNumber = 1;
      this._history = [];
      this._comments = {};
      this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
      this._hash = this._computeHash();
      this._positionCount = /* @__PURE__ */ new Map();
      this._header["SetUp"] = null;
      this._header["FEN"] = null;
    }
    load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
      let tokens = fen.split(/\s+/);
      if (tokens.length >= 2 && tokens.length < 6) {
        const adjustments = ["-", "-", "0", "1"];
        fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
      }
      tokens = fen.split(/\s+/);
      if (!skipValidation) {
        const { ok, error } = validateFen(fen);
        if (!ok) {
          throw new Error(error);
        }
      }
      const position = tokens[0];
      let square = 0;
      this.clear({ preserveHeaders });
      for (let i = 0; i < position.length; i++) {
        const piece = position.charAt(i);
        if (piece === "/") {
          square += 8;
        } else if (isDigit(piece)) {
          square += parseInt(piece, 10);
        } else {
          const color = piece < "a" ? WHITE : BLACK;
          this._put({ type: piece.toLowerCase(), color }, algebraic(square));
          square++;
        }
      }
      this._turn = tokens[1];
      if (tokens[2].indexOf("K") > -1) {
        this._castling.w |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("Q") > -1) {
        this._castling.w |= BITS.QSIDE_CASTLE;
      }
      if (tokens[2].indexOf("k") > -1) {
        this._castling.b |= BITS.KSIDE_CASTLE;
      }
      if (tokens[2].indexOf("q") > -1) {
        this._castling.b |= BITS.QSIDE_CASTLE;
      }
      this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
      this._halfMoves = parseInt(tokens[4], 10);
      this._moveNumber = parseInt(tokens[5], 10);
      this._hash = this._computeHash();
      this._updateSetup(fen);
      this._incPositionCount();
    }
    fen({ forceEnpassantSquare = false } = {}) {
      let empty = 0;
      let fen = "";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i]) {
          if (empty > 0) {
            fen += empty;
            empty = 0;
          }
          const { color, type: piece } = this._board[i];
          fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
        } else {
          empty++;
        }
        if (i + 1 & 136) {
          if (empty > 0) {
            fen += empty;
          }
          if (i !== Ox88.h1) {
            fen += "/";
          }
          empty = 0;
          i += 8;
        }
      }
      let castling = "";
      if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
        castling += "K";
      }
      if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
        castling += "Q";
      }
      if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
        castling += "k";
      }
      if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
        castling += "q";
      }
      castling = castling || "-";
      let epSquare = "-";
      if (this._epSquare !== EMPTY) {
        if (forceEnpassantSquare) {
          epSquare = algebraic(this._epSquare);
        } else {
          const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
          for (const square of squares) {
            if (square & 136) {
              continue;
            }
            const color = this._turn;
            if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
              this._makeMove({
                color,
                from: square,
                to: this._epSquare,
                piece: PAWN,
                captured: PAWN,
                flags: BITS.EP_CAPTURE
              });
              const isLegal = !this._isKingAttacked(color);
              this._undoMove();
              if (isLegal) {
                epSquare = algebraic(this._epSquare);
                break;
              }
            }
          }
        }
      }
      return [
        fen,
        this._turn,
        castling,
        epSquare,
        this._halfMoves,
        this._moveNumber
      ].join(" ");
    }
    _pieceKey(i) {
      if (!this._board[i]) {
        return 0n;
      }
      const { color, type } = this._board[i];
      const colorIndex = {
        w: 0,
        b: 1
      }[color];
      const typeIndex = {
        p: 0,
        n: 1,
        b: 2,
        r: 3,
        q: 4,
        k: 5
      }[type];
      return PIECE_KEYS[colorIndex][typeIndex][i];
    }
    _epKey() {
      return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
    }
    _castlingKey() {
      const index2 = this._castling.w >> 5 | this._castling.b >> 3;
      return CASTLING_KEYS[index2];
    }
    _computeHash() {
      let hash = 0n;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i]) {
          hash ^= this._pieceKey(i);
        }
      }
      hash ^= this._epKey();
      hash ^= this._castlingKey();
      if (this._turn === "b") {
        hash ^= SIDE_KEY;
      }
      return hash;
    }
    /*
     * Called when the initial board setup is changed with put() or remove().
     * modifies the SetUp and FEN properties of the header object. If the FEN
     * is equal to the default position, the SetUp and FEN are deleted the setup
     * is only updated if history.length is zero, ie moves haven't been made.
     */
    _updateSetup(fen) {
      if (this._history.length > 0)
        return;
      if (fen !== DEFAULT_POSITION) {
        this._header["SetUp"] = "1";
        this._header["FEN"] = fen;
      } else {
        this._header["SetUp"] = null;
        this._header["FEN"] = null;
      }
    }
    reset() {
      this.load(DEFAULT_POSITION);
    }
    get(square) {
      return this._board[Ox88[square]];
    }
    findPiece(piece) {
      const squares = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (!this._board[i] || this._board[i]?.color !== piece.color) {
          continue;
        }
        if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
          squares.push(algebraic(i));
        }
      }
      return squares;
    }
    put({ type, color }, square) {
      if (this._put({ type, color }, square)) {
        this._updateCastlingRights();
        this._updateEnPassantSquare();
        this._updateSetup(this.fen());
        return true;
      }
      return false;
    }
    _set(sq2, piece) {
      this._hash ^= this._pieceKey(sq2);
      this._board[sq2] = piece;
      this._hash ^= this._pieceKey(sq2);
    }
    _put({ type, color }, square) {
      if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
        return false;
      }
      if (!(square in Ox88)) {
        return false;
      }
      const sq2 = Ox88[square];
      if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq2)) {
        return false;
      }
      const currentPieceOnSquare = this._board[sq2];
      if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
        this._kings[currentPieceOnSquare.color] = EMPTY;
      }
      this._set(sq2, { type, color });
      if (type === KING) {
        this._kings[color] = sq2;
      }
      return true;
    }
    _clear(sq2) {
      this._hash ^= this._pieceKey(sq2);
      delete this._board[sq2];
    }
    remove(square) {
      const piece = this.get(square);
      this._clear(Ox88[square]);
      if (piece && piece.type === KING) {
        this._kings[piece.color] = EMPTY;
      }
      this._updateCastlingRights();
      this._updateEnPassantSquare();
      this._updateSetup(this.fen());
      return piece;
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
      const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
      if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
        this._castling.w &= -65;
      }
      if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
        this._castling.w &= -33;
      }
      if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
        this._castling.b &= -65;
      }
      if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
        this._castling.b &= -33;
      }
      this._hash ^= this._castlingKey();
    }
    _updateEnPassantSquare() {
      if (this._epSquare === EMPTY) {
        return;
      }
      const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
      const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
      const attackers = [currentSquare + 1, currentSquare - 1];
      if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
        return;
      }
      const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
      if (!attackers.some(canCapture)) {
        this._hash ^= this._epKey();
        this._epSquare = EMPTY;
      }
    }
    _attacked(color, square, verbose) {
      const attackers = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        if (this._board[i] === void 0 || this._board[i].color !== color) {
          continue;
        }
        const piece = this._board[i];
        const difference = i - square;
        if (difference === 0) {
          continue;
        }
        const index2 = difference + 119;
        if (ATTACKS[index2] & PIECE_MASKS[piece.type]) {
          if (piece.type === PAWN) {
            if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
              if (!verbose) {
                return true;
              } else {
                attackers.push(algebraic(i));
              }
            }
            continue;
          }
          if (piece.type === "n" || piece.type === "k") {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
          const offset = RAYS[index2];
          let j = i + offset;
          let blocked = false;
          while (j !== square) {
            if (this._board[j] != null) {
              blocked = true;
              break;
            }
            j += offset;
          }
          if (!blocked) {
            if (!verbose) {
              return true;
            } else {
              attackers.push(algebraic(i));
              continue;
            }
          }
        }
      }
      if (verbose) {
        return attackers;
      } else {
        return false;
      }
    }
    attackers(square, attackedBy) {
      if (!attackedBy) {
        return this._attacked(this._turn, Ox88[square], true);
      } else {
        return this._attacked(attackedBy, Ox88[square], true);
      }
    }
    _isKingAttacked(color) {
      const square = this._kings[color];
      return square === -1 ? false : this._attacked(swapColor(color), square);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(square, attackedBy) {
      return this._attacked(attackedBy, Ox88[square]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      const pieces = {
        b: 0,
        n: 0,
        r: 0,
        q: 0,
        k: 0,
        p: 0
      };
      const bishops = [];
      let numPieces = 0;
      let squareColor = 0;
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        squareColor = (squareColor + 1) % 2;
        if (i & 136) {
          i += 7;
          continue;
        }
        const piece = this._board[i];
        if (piece) {
          pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
          if (piece.type === BISHOP) {
            bishops.push(squareColor);
          }
          numPieces++;
        }
      }
      if (numPieces === 2) {
        return true;
      } else if (
        // k vs. kn .... or .... k vs. kb
        numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
      ) {
        return true;
      } else if (numPieces === pieces[BISHOP] + 2) {
        let sum = 0;
        const len = bishops.length;
        for (let i = 0; i < len; i++) {
          sum += bishops[i];
        }
        if (sum === 0 || sum === len) {
          return true;
        }
      }
      return false;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
      const moves = this._moves({ square, piece });
      if (verbose) {
        return moves.map((move) => new Move(this, move));
      } else {
        return moves.map((move) => this._moveToSan(move, moves));
      }
    }
    _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
      const forSquare = square ? square.toLowerCase() : void 0;
      const forPiece = piece?.toLowerCase();
      const moves = [];
      const us = this._turn;
      const them = swapColor(us);
      let firstSquare = Ox88.a8;
      let lastSquare = Ox88.h1;
      let singleSquare = false;
      if (forSquare) {
        if (!(forSquare in Ox88)) {
          return [];
        } else {
          firstSquare = lastSquare = Ox88[forSquare];
          singleSquare = true;
        }
      }
      for (let from = firstSquare; from <= lastSquare; from++) {
        if (from & 136) {
          from += 7;
          continue;
        }
        if (!this._board[from] || this._board[from].color === them) {
          continue;
        }
        const { type } = this._board[from];
        let to;
        if (type === PAWN) {
          if (forPiece && forPiece !== type)
            continue;
          to = from + PAWN_OFFSETS[us][0];
          if (!this._board[to]) {
            addMove(moves, us, from, to, PAWN);
            to = from + PAWN_OFFSETS[us][1];
            if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
              addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
            }
          }
          for (let j = 2; j < 4; j++) {
            to = from + PAWN_OFFSETS[us][j];
            if (to & 136)
              continue;
            if (this._board[to]?.color === them) {
              addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
            } else if (to === this._epSquare) {
              addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
            }
          }
        } else {
          if (forPiece && forPiece !== type)
            continue;
          for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
            const offset = PIECE_OFFSETS[type][j];
            to = from;
            while (true) {
              to += offset;
              if (to & 136)
                break;
              if (!this._board[to]) {
                addMove(moves, us, from, to, type);
              } else {
                if (this._board[to].color === us)
                  break;
                addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                break;
              }
              if (type === KNIGHT || type === KING)
                break;
            }
          }
        }
      }
      if (forPiece === void 0 || forPiece === KING) {
        if (!singleSquare || lastSquare === this._kings[us]) {
          if (this._castling[us] & BITS.KSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom + 2;
            if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
            }
          }
          if (this._castling[us] & BITS.QSIDE_CASTLE) {
            const castlingFrom = this._kings[us];
            const castlingTo = castlingFrom - 2;
            if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
              addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
            }
          }
        }
      }
      if (!legal || this._kings[us] === -1) {
        return moves;
      }
      const legalMoves = [];
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(us)) {
          legalMoves.push(moves[i]);
        }
        this._undoMove();
      }
      return legalMoves;
    }
    move(move, { strict = false } = {}) {
      let moveObj = null;
      if (typeof move === "string") {
        moveObj = this._moveFromSan(move, strict);
      } else if (move === null) {
        moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
      } else if (typeof move === "object") {
        const moves = this._moves();
        for (let i = 0, len = moves.length; i < len; i++) {
          if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
            moveObj = moves[i];
            break;
          }
        }
      }
      if (!moveObj) {
        if (typeof move === "string") {
          throw new Error(`Invalid move: ${move}`);
        } else {
          throw new Error(`Invalid move: ${JSON.stringify(move)}`);
        }
      }
      if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
        throw new Error("Null move not allowed when in check");
      }
      const prettyMove = new Move(this, moveObj);
      this._makeMove(moveObj);
      this._incPositionCount();
      return prettyMove;
    }
    _push(move) {
      this._history.push({
        move,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber
      });
    }
    _movePiece(from, to) {
      this._hash ^= this._pieceKey(from);
      this._board[to] = this._board[from];
      delete this._board[from];
      this._hash ^= this._pieceKey(to);
    }
    _makeMove(move) {
      const us = this._turn;
      const them = swapColor(us);
      this._push(move);
      if (move.flags & BITS.NULL_MOVE) {
        if (us === BLACK) {
          this._moveNumber++;
        }
        this._halfMoves++;
        this._turn = them;
        this._epSquare = EMPTY;
        return;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      if (move.captured) {
        this._hash ^= this._pieceKey(move.to);
      }
      this._movePiece(move.from, move.to);
      if (move.flags & BITS.EP_CAPTURE) {
        if (this._turn === BLACK) {
          this._clear(move.to - 16);
        } else {
          this._clear(move.to + 16);
        }
      }
      if (move.promotion) {
        this._clear(move.to);
        this._set(move.to, { type: move.promotion, color: us });
      }
      if (this._board[move.to].type === KING) {
        this._kings[us] = move.to;
        if (move.flags & BITS.KSIDE_CASTLE) {
          const castlingTo = move.to - 1;
          const castlingFrom = move.to + 1;
          this._movePiece(castlingFrom, castlingTo);
        } else if (move.flags & BITS.QSIDE_CASTLE) {
          const castlingTo = move.to + 1;
          const castlingFrom = move.to - 2;
          this._movePiece(castlingFrom, castlingTo);
        }
        this._castling[us] = 0;
      }
      if (this._castling[us]) {
        for (let i = 0, len = ROOKS[us].length; i < len; i++) {
          if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
            this._castling[us] ^= ROOKS[us][i].flag;
            break;
          }
        }
      }
      if (this._castling[them]) {
        for (let i = 0, len = ROOKS[them].length; i < len; i++) {
          if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
            this._castling[them] ^= ROOKS[them][i].flag;
            break;
          }
        }
      }
      this._hash ^= this._castlingKey();
      if (move.flags & BITS.BIG_PAWN) {
        let epSquare;
        if (us === BLACK) {
          epSquare = move.to - 16;
        } else {
          epSquare = move.to + 16;
        }
        if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
          this._epSquare = epSquare;
          this._hash ^= this._epKey();
        } else {
          this._epSquare = EMPTY;
        }
      } else {
        this._epSquare = EMPTY;
      }
      if (move.piece === PAWN) {
        this._halfMoves = 0;
      } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
        this._halfMoves = 0;
      } else {
        this._halfMoves++;
      }
      if (us === BLACK) {
        this._moveNumber++;
      }
      this._turn = them;
      this._hash ^= SIDE_KEY;
    }
    undo() {
      const hash = this._hash;
      const move = this._undoMove();
      if (move) {
        const prettyMove = new Move(this, move);
        this._decPositionCount(hash);
        return prettyMove;
      }
      return null;
    }
    _undoMove() {
      const old = this._history.pop();
      if (old === void 0) {
        return null;
      }
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      const move = old.move;
      this._kings = old.kings;
      this._turn = old.turn;
      this._castling = old.castling;
      this._epSquare = old.epSquare;
      this._halfMoves = old.halfMoves;
      this._moveNumber = old.moveNumber;
      this._hash ^= this._epKey();
      this._hash ^= this._castlingKey();
      this._hash ^= SIDE_KEY;
      const us = this._turn;
      const them = swapColor(us);
      if (move.flags & BITS.NULL_MOVE) {
        return move;
      }
      this._movePiece(move.to, move.from);
      if (move.piece) {
        this._clear(move.from);
        this._set(move.from, { type: move.piece, color: us });
      }
      if (move.captured) {
        if (move.flags & BITS.EP_CAPTURE) {
          let index2;
          if (us === BLACK) {
            index2 = move.to - 16;
          } else {
            index2 = move.to + 16;
          }
          this._set(index2, { type: PAWN, color: them });
        } else {
          this._set(move.to, { type: move.captured, color: them });
        }
      }
      if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
        let castlingTo, castlingFrom;
        if (move.flags & BITS.KSIDE_CASTLE) {
          castlingTo = move.to + 1;
          castlingFrom = move.to - 1;
        } else {
          castlingTo = move.to - 2;
          castlingFrom = move.to + 1;
        }
        this._movePiece(castlingFrom, castlingTo);
      }
      return move;
    }
    pgn({ newline = "\n", maxWidth = 0 } = {}) {
      const result = [];
      let headerExists = false;
      for (const i in this._header) {
        const headerTag = this._header[i];
        if (headerTag)
          result.push(`[${i} "${this._header[i]}"]` + newline);
        headerExists = true;
      }
      if (headerExists && this._history.length) {
        result.push(newline);
      }
      const appendComment = (moveString2) => {
        const comment = this._comments[this.fen()];
        if (typeof comment !== "undefined") {
          const delimiter = moveString2.length > 0 ? " " : "";
          moveString2 = `${moveString2}${delimiter}{${comment}}`;
        }
        return moveString2;
      };
      const reversedHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      const moves = [];
      let moveString = "";
      if (reversedHistory.length === 0) {
        moves.push(appendComment(""));
      }
      while (reversedHistory.length > 0) {
        moveString = appendComment(moveString);
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (!this._history.length && move.color === "b") {
          const prefix = `${this._moveNumber}. ...`;
          moveString = moveString ? `${moveString} ${prefix}` : prefix;
        } else if (move.color === "w") {
          if (moveString.length) {
            moves.push(moveString);
          }
          moveString = this._moveNumber + ".";
        }
        moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
        this._makeMove(move);
      }
      if (moveString.length) {
        moves.push(appendComment(moveString));
      }
      moves.push(this._header.Result || "*");
      if (maxWidth === 0) {
        return result.join("") + moves.join(" ");
      }
      const strip = function() {
        if (result.length > 0 && result[result.length - 1] === " ") {
          result.pop();
          return true;
        }
        return false;
      };
      const wrapComment = function(width, move) {
        for (const token of move.split(" ")) {
          if (!token) {
            continue;
          }
          if (width + token.length > maxWidth) {
            while (strip()) {
              width--;
            }
            result.push(newline);
            width = 0;
          }
          result.push(token);
          width += token.length;
          result.push(" ");
          width++;
        }
        if (strip()) {
          width--;
        }
        return width;
      };
      let currentWidth = 0;
      for (let i = 0; i < moves.length; i++) {
        if (currentWidth + moves[i].length > maxWidth) {
          if (moves[i].includes("{")) {
            currentWidth = wrapComment(currentWidth, moves[i]);
            continue;
          }
        }
        if (currentWidth + moves[i].length > maxWidth && i !== 0) {
          if (result[result.length - 1] === " ") {
            result.pop();
          }
          result.push(newline);
          currentWidth = 0;
        } else if (i !== 0) {
          result.push(" ");
          currentWidth++;
        }
        result.push(moves[i]);
        currentWidth += moves[i].length;
      }
      return result.join("");
    }
    /**
     * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
     */
    header(...args) {
      for (let i = 0; i < args.length; i += 2) {
        if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
          this._header[args[i]] = args[i + 1];
        }
      }
      return this._header;
    }
    // TODO: value validation per spec
    setHeader(key, value2) {
      this._header[key] = value2 ?? SEVEN_TAG_ROSTER[key] ?? null;
      return this.getHeaders();
    }
    removeHeader(key) {
      if (key in this._header) {
        this._header[key] = SEVEN_TAG_ROSTER[key] || null;
        return true;
      }
      return false;
    }
    // return only non-null headers (omit placemarker nulls)
    getHeaders() {
      const nonNullHeaders = {};
      for (const [key, value2] of Object.entries(this._header)) {
        if (value2 !== null) {
          nonNullHeaders[key] = value2;
        }
      }
      return nonNullHeaders;
    }
    loadPgn(pgn3, { strict = false, newlineChar = "\r?\n" } = {}) {
      if (newlineChar !== "\r?\n") {
        pgn3 = pgn3.replace(new RegExp(newlineChar, "g"), "\n");
      }
      const parsedPgn = peg$parse(pgn3);
      this.reset();
      const headers = parsedPgn.headers;
      let fen = "";
      for (const key in headers) {
        if (key.toLowerCase() === "fen") {
          fen = headers[key];
        }
        this.header(key, headers[key]);
      }
      if (!strict) {
        if (fen) {
          this.load(fen, { preserveHeaders: true });
        }
      } else {
        if (headers["SetUp"] === "1") {
          if (!("FEN" in headers)) {
            throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
          }
          this.load(headers["FEN"], { preserveHeaders: true });
        }
      }
      let node2 = parsedPgn.root;
      while (node2) {
        if (node2.move) {
          const move = this._moveFromSan(node2.move, strict);
          if (move == null) {
            throw new Error(`Invalid move in PGN: ${node2.move}`);
          } else {
            this._makeMove(move);
            this._incPositionCount();
          }
        }
        if (node2.comment !== void 0) {
          this._comments[this.fen()] = node2.comment;
        }
        node2 = node2.variations[0];
      }
      const result = parsedPgn.result;
      if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
        this.setHeader("Result", result);
      }
    }
    /*
     * Convert a move from 0x88 coordinates to Standard Algebraic Notation
     * (SAN)
     *
     * @param {boolean} strict Use the strict SAN parser. It will throw errors
     * on overly disambiguated moves (see below):
     *
     * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
     * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
     * 4. ... Ne7 is technically the valid SAN
     */
    _moveToSan(move, moves) {
      let output = "";
      if (move.flags & BITS.KSIDE_CASTLE) {
        output = "O-O";
      } else if (move.flags & BITS.QSIDE_CASTLE) {
        output = "O-O-O";
      } else if (move.flags & BITS.NULL_MOVE) {
        return SAN_NULLMOVE;
      } else {
        if (move.piece !== PAWN) {
          const disambiguator = getDisambiguator(move, moves);
          output += move.piece.toUpperCase() + disambiguator;
        }
        if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
          if (move.piece === PAWN) {
            output += algebraic(move.from)[0];
          }
          output += "x";
        }
        output += algebraic(move.to);
        if (move.promotion) {
          output += "=" + move.promotion.toUpperCase();
        }
      }
      this._makeMove(move);
      if (this.isCheck()) {
        if (this.isCheckmate()) {
          output += "#";
        } else {
          output += "+";
        }
      }
      this._undoMove();
      return output;
    }
    // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
    _moveFromSan(move, strict = false) {
      let cleanMove = strippedSan(move);
      if (!strict) {
        if (cleanMove === "0-0") {
          cleanMove = "O-O";
        } else if (cleanMove === "0-0-0") {
          cleanMove = "O-O-O";
        }
      }
      if (cleanMove == SAN_NULLMOVE) {
        const res = {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: BITS.NULL_MOVE
        };
        return res;
      }
      let pieceType = inferPieceType(cleanMove);
      let moves = this._moves({ legal: true, piece: pieceType });
      for (let i = 0, len = moves.length; i < len; i++) {
        if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
          return moves[i];
        }
      }
      if (strict) {
        return null;
      }
      let piece = void 0;
      let matches = void 0;
      let from = void 0;
      let to = void 0;
      let promotion = void 0;
      let overlyDisambiguated = false;
      matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
      if (matches) {
        piece = matches[1];
        from = matches[2];
        to = matches[3];
        promotion = matches[4];
        if (from.length == 1) {
          overlyDisambiguated = true;
        }
      } else {
        matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
        if (matches) {
          piece = matches[1];
          from = matches[2];
          to = matches[3];
          promotion = matches[4];
          if (from.length == 1) {
            overlyDisambiguated = true;
          }
        }
      }
      pieceType = inferPieceType(cleanMove);
      moves = this._moves({
        legal: true,
        piece: piece ? piece : pieceType
      });
      if (!to) {
        return null;
      }
      for (let i = 0, len = moves.length; i < len; i++) {
        if (!from) {
          if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
            return moves[i];
          }
        } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
          return moves[i];
        } else if (overlyDisambiguated) {
          const square = algebraic(moves[i].from);
          if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
            return moves[i];
          }
        }
      }
      return null;
    }
    ascii() {
      let s = "   +------------------------+\n";
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (file(i) === 0) {
          s += " " + "87654321"[rank(i)] + " |";
        }
        if (this._board[i]) {
          const piece = this._board[i].type;
          const color = this._board[i].color;
          const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
          s += " " + symbol + " ";
        } else {
          s += " . ";
        }
        if (i + 1 & 136) {
          s += "|\n";
          i += 8;
        }
      }
      s += "   +------------------------+\n";
      s += "     a  b  c  d  e  f  g  h";
      return s;
    }
    perft(depth) {
      const moves = this._moves({ legal: false });
      let nodes = 0;
      const color = this._turn;
      for (let i = 0, len = moves.length; i < len; i++) {
        this._makeMove(moves[i]);
        if (!this._isKingAttacked(color)) {
          if (depth - 1 > 0) {
            nodes += this.perft(depth - 1);
          } else {
            nodes++;
          }
        }
        this._undoMove();
      }
      return nodes;
    }
    setTurn(color) {
      if (this._turn == color) {
        return false;
      }
      this.move("--");
      return true;
    }
    turn() {
      return this._turn;
    }
    board() {
      const output = [];
      let row = [];
      for (let i = Ox88.a8; i <= Ox88.h1; i++) {
        if (this._board[i] == null) {
          row.push(null);
        } else {
          row.push({
            square: algebraic(i),
            type: this._board[i].type,
            color: this._board[i].color
          });
        }
        if (i + 1 & 136) {
          output.push(row);
          row = [];
          i += 8;
        }
      }
      return output;
    }
    squareColor(square) {
      if (square in Ox88) {
        const sq2 = Ox88[square];
        return (rank(sq2) + file(sq2)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose = false } = {}) {
      const reversedHistory = [];
      const moveHistory = [];
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        if (verbose) {
          moveHistory.push(new Move(this, move));
        } else {
          moveHistory.push(this._moveToSan(move, this._moves()));
        }
        this._makeMove(move);
      }
      return moveHistory;
    }
    /*
     * Keeps track of position occurrence counts for the purpose of repetition
     * checking. Old positions are removed from the map if their counts are reduced to 0.
     */
    _getPositionCount(hash) {
      return this._positionCount.get(hash) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
    }
    _decPositionCount(hash) {
      const currentCount = this._positionCount.get(hash) ?? 0;
      if (currentCount === 1) {
        this._positionCount.delete(hash);
      } else {
        this._positionCount.set(hash, currentCount - 1);
      }
    }
    _pruneComments() {
      const reversedHistory = [];
      const currentComments = {};
      const copyComment = (fen) => {
        if (fen in this._comments) {
          currentComments[fen] = this._comments[fen];
        }
      };
      while (this._history.length > 0) {
        reversedHistory.push(this._undoMove());
      }
      copyComment(this.fen());
      while (true) {
        const move = reversedHistory.pop();
        if (!move) {
          break;
        }
        this._makeMove(move);
        copyComment(this.fen());
      }
      this._comments = currentComments;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(comment) {
      this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
    }
    /**
     * @deprecated Renamed to `removeComment` for consistency
     */
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      const comment = this._comments[this.fen()];
      delete this._comments[this.fen()];
      return comment;
    }
    getComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        return { fen, comment: this._comments[fen] };
      });
    }
    /**
     * @deprecated Renamed to `removeComments` for consistency
     */
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      this._pruneComments();
      return Object.keys(this._comments).map((fen) => {
        const comment = this._comments[fen];
        delete this._comments[fen];
        return { fen, comment };
      });
    }
    setCastlingRights(color, rights) {
      for (const side of [KING, QUEEN]) {
        if (rights[side] !== void 0) {
          if (rights[side]) {
            this._castling[color] |= SIDES[side];
          } else {
            this._castling[color] &= ~SIDES[side];
          }
        }
      }
      this._updateCastlingRights();
      const result = this.getCastlingRights(color);
      return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
    }
    getCastlingRights(color) {
      return {
        [KING]: (this._castling[color] & SIDES[KING]) !== 0,
        [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };

  // engine.js
  var value = { p: 100, n: 318, b: 335, r: 500, q: 920, k: 2e4 };
  var sq = (i) => "abcdefgh"[i % 16] + (8 - (i >> 4));
  function score(g) {
    let v = 0;
    for (let i = 0; i < 120; i++) {
      if (i & 8) {
        i += 7;
        continue;
      }
      const p = g._board[i];
      if (!p) continue;
      const rank2 = p.color === "w" ? 7 - (i >> 4) : i >> 4, x = i % 16;
      const c = 7 - Math.abs(x - 3.5) - Math.abs(rank2 - 3.5);
      let bonus = 0;
      switch (p.type) {
        case "p":
          bonus = rank2 * rank2 * 2 + c * 2 + ((x === 3 || x === 4) && rank2 > 1 ? 14 : 0);
          break;
        case "n":
          bonus = 8 * c;
          break;
        case "b":
          bonus = c * 4 + (rank2 ? 8 : 0);
          break;
        case "k":
          bonus = rank2 ? -c * 6 : x === 6 || x === 2 ? 38 : 0;
          break;
        case "r":
          bonus = rank2 === 6 ? 26 : 0;
          break;
        case "q":
          bonus = c * 1.5;
      }
      v += (value[p.type] + bonus) * (p.color === "w" ? 1 : -1);
    }
    return g.turn() === "w" ? v : -v;
  }
  var order = (m) => (m.promotion ? value[m.promotion] : 0) + (m.captured ? value[m.captured] * 10 - value[m.piece] * 0.1 : 0);
  function think(fen, level2) {
    const g = new Chess(fen), options = g._moves();
    if (!options.length) return;
    const time = performance.now() + [75, 170, 380, 750, 1350][level2];
    let nodes = 0;
    function search(depth, a, b, ply) {
      if ((++nodes & 255) === 0 && performance.now() > time) throw "limit";
      const check = g.isCheck();
      if (depth <= 0 && !check) {
        const staticScore = score(g);
        if (staticScore >= b || depth <= -[0, 1, 2, 3, 4][level2]) return staticScore;
        a = Math.max(a, staticScore);
      }
      let moves = g._moves();
      if (!moves.length) return check ? -9e4 + ply : 0;
      if (depth < -5) return score(g);
      if (depth <= 0 && !check) moves = moves.filter((m2) => m2.captured || m2.promotion);
      moves.sort((l, r) => order(r) - order(l));
      for (let m2 of moves) {
        g._makeMove(m2);
        const v = -search(depth - 1, -b, -a, ply + 1);
        g._undoMove();
        if (v >= b) return v;
        a = Math.max(a, v);
      }
      return a;
    }
    let ranked = options.map((m2) => ({ m: m2, v: 0 }));
    try {
      for (let depth = 1; depth <= [1, 2, 3, 4, 6][level2]; depth++) {
        let best = -Infinity, round = [];
        for (let { m: m2 } of ranked) {
          g._makeMove(m2);
          const v = -search(depth - 1, -Infinity, level2 < 3 ? Infinity : -best + 18, 1);
          g._undoMove();
          round.push({ m: m2, v });
          best = Math.max(best, v);
        }
        ranked = round.sort((x, y) => y.v - x.v);
        if (best > 8e4) break;
      }
    } catch (err) {
      if (err !== "limit") throw err;
    }
    const random = Math.random() < [0.38, 0.16, 0.045, 0, 0][level2];
    const noise = [130, 85, 42, 16, 5][level2];
    const { m } = random ? ranked[Math.floor(Math.random() * ranked.length)] : ranked.map((o) => ({ ...o, s: o.v + Math.random() * noise })).sort((x, y) => y.s - x.s)[0];
    return { from: sq(m.from), to: sq(m.to), promotion: m.promotion };
  }

  // content.js
  var bots = [
    ["Fiete", "fox", 600, "Einsteiger", "Ich lerne auch noch. Lass uns zusammen üben!", "#285b58"],
    ["Pip", "penguin", 850, "Anfänger", "Ich mag kurze Partien und lange Diagonalen.", "#345279"],
    ["Bruno", "bear", 1100, "Geübt", "Pass auf deine Figuren auf. Ich schlage gern zu!", "#714837"],
    ["Luna", "cat", 1400, "Stark", "Ich habe schon einen Plan. Und du?", "#504171"],
    ["Rex", "wolf", 1700, "Experte", "Zeig mir, was du draufhast. Jeder Zug zählt.", "#755629"]
  ];
  var lessons = [
    ["Der erste Zug", "start", "e2e4", "Zieh den Bauern vor deinem König zwei Felder nach vorn. Beim ersten Zug darf ein Bauer ein oder zwei freie Felder vorrücken.", "Zieh von e2 nach e4.", "Jetzt kontrollierst du d5 und f5. Außerdem haben Dame und Läufer Platz."],
    ["Schräg schlagen", "7k/8/8/3p4/4P3/8/8/6K1", "e4d5", "Ein Bauer zieht geradeaus, schlägt aber ein Feld schräg nach vorn. Hol dir den schwarzen Bauern.", "Dein Bauer auf e4 greift d5 an.", "Geschlagen! Von d5 aus greift dein Bauer jetzt c6 und e6 an."],
    ["Der Turm", "7k/8/8/1n6/8/8/8/1R4K1", "b1b5", "Türme ziehen gerade, waagerecht oder senkrecht. Schlag den Springer, der auf derselben Linie steht.", "Zieh den Turm vier Felder nach oben.", "Dein Turm nutzt die freie b-Linie und gewinnt den Springer."],
    ["Der Läufer", "6k1/8/7r/8/8/8/8/2B3K1", "c1h6", "Ein Läufer zieht diagonal und bleibt immer auf derselben Feldfarbe. Schlag den Turm.", "Folge der Diagonale von c1 bis h6.", "Dein Läufer hat die lange Diagonale genutzt und einen Turm gewonnen."],
    ["Der Springer", "7k/8/8/8/8/2q5/PPPP4/1N4K1", "b1c3", "Der Springer zieht in L-Form. Zwei Felder in eine Richtung, eins zur Seite. Spring über die Bauern und fang die Dame!", "Von b1 aus geht es zweimal nach oben und einmal nach rechts.", "Der Springer kann als einzige Figur über andere Figuren springen."],
    ["Die Dame", "6k1/8/8/7r/8/8/8/3Q2K1", "d1h5", "Die Dame kann wie ein Turm und wie ein Läufer ziehen. Nimm den ungeschützten Turm auf h5.", "Zieh diagonal nach rechts oben.", "Deine Dame beherrscht nun die fünfte Reihe und die h-Linie."],
    ["Raus aus dem Schach", "6k1/8/8/8/8/8/4r3/4K3", "e1e2", "Der König zieht ein Feld in jede Richtung. Du stehst im Schach. Schlag die angreifende Figur, wenn ihr Feld sicher ist.", "Der Turm auf e2 ist ungedeckt.", "Die Gefahr ist weg. Nur die beiden Könige bleiben übrig, also ist die Partie remis."],
    ["Kurze Rochade", "r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1", "e1g1", "Bring deinen König in Sicherheit. Zieh ihn zwei Felder Richtung h1. Dafür müssen König und Turm ungezogen sein und der Weg frei. Der König darf dabei weder im Schach stehen noch durch ein bedrohtes Feld ziehen oder dort landen.", "Zieh den König von e1 nach g1. Der Turm zieht automatisch mit.", "Der König steht hinter seinen Bauern, der Turm ist jetzt auf f1 aktiv."],
    ["Umwandlung", "8/1P5k/8/8/8/8/8/6K1", "b7b8q", "Auf der letzten Reihe wird ein Bauer zur Dame, zum Turm, zum Läufer oder zum Springer. Hol dir eine Dame.", "Schiebe b7 auf b8 und wähle die Dame.", "Mit König und Dame kannst du den gegnerischen König allein mattsetzen."],
    ["En passant", "6k1/8/8/3pP3/8/8/8/6K1 w - d6 0 12", "e5d6", "Schwarz ist gerade von d7 nach d5 gezogen. Direkt nach diesem Doppelschritt darf dein Bauer ihn so schlagen, als stünde er auf d6.", "Zieh den Bauern von e5 auf das leere Feld d6.", "Das nennt man „en passant“. Die Chance gilt nur im direkt folgenden Zug."],
    ["Figuren entwickeln", "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2", "g1f3", "Beide Seiten haben einen Bauern ins Zentrum gezogen. Entwickle einen Springer und greife gleichzeitig den Bauern auf e5 an.", "Der Springer auf g1 kann e5 von f3 aus angreifen.", "Du bringst eine neue Figur ins Spiel und bereitest die kurze Rochade vor."],
    ["Dein erstes Matt", "7k/8/5KQ1/8/8/8/8/8", "g6g7", "Setze die Dame direkt neben den schwarzen König. Sie soll Schach geben, alle Fluchtfelder sperren und von deinem König gedeckt sein.", "Dein König auf f6 schützt g7.", "Schachmatt! Schwarz kann die Dame weder schlagen noch dem Schach entkommen."]
  ];
  var puzzles = [
    ["Grundreihenmatt", "6k1/5ppp/8/8/8/8/5PPP/3R2K1", "d1d8", "Setze Schwarz mit einem Zug matt.", "Die Bauern sperren ihren eigenen König ein. Nutze die achte Reihe.", "Dein Turm kontrolliert die ganze Grundreihe. Die eigenen Bauern blockieren alle Auswege."],
    ["Springergabel", "3q3k/8/8/4N3/8/8/8/6K1", "e5f7 h8g8 f7d8", "Greife König und Dame gleichzeitig an und gewinne dann die Dame.", "Von f7 aus greift der Springer h8 und d8 an.", "Erst das Schach, dann die Dame. Schwarz hatte keine Zeit, sie zu retten."],
    ["Kuss des Todes", "k7/8/2K5/8/8/1Q6/8/8", "b3b7", "Setze Schwarz in einem Zug matt.", "Bring die Dame auf die siebte Reihe. Dein König hilft.", "Die Dame kontrolliert die Fluchtfelder und dein König schützt sie."],
    ["Der Spieß", "3q4/8/3k4/8/8/8/8/R5K1", "a1d1 d6e6 d1d8", "Locke den König mit Schach aus der d-Linie und erobere die Dame.", "König und Dame stehen hintereinander. Stell deinen Turm auf d1.", "Der König musste ausweichen. Dahinter wartete die wertvolle Dame."],
    ["Schwarz schlägt zu", "4r1k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1", "e8e1", "Jetzt spielst du Schwarz. Finde das Matt in einem Zug.", "Prüfe die erste Reihe von Weiß.", "Auch aus schwarzer Sicht funktioniert das Grundreihenmatt."],
    ["Bauerngabel", "6k1/8/8/2r1q3/8/2PP4/8/6K1", "d3d4 e5f6 d4c5", "Greife mit deinem Bauern beide Schwerfiguren an. Nimm danach den Turm.", "Ein weißer Bauer auf d4 greift c5 und e5 an.", "Selbst ein kleiner Bauer kann zwei wertvolle Figuren gleichzeitig bedrohen."],
    ["Ersticktes Matt", "6rk/6pp/8/4N3/8/8/8/6K1", "e5f7", "Setze Schwarz mit dem Springer matt.", "Schwarz hat kein einziges Fluchtfeld. Ein Schach reicht.", "Eigene Figuren nehmen dem König die Luft. Das Schach des Springers lässt sich nicht blocken."],
    ["Die lange Diagonale", "7k/8/8/8/5q2/8/8/2B3K1", "c1f4", "Welche schwarze Figur kannst du sofort gewinnen?", "Folge der Diagonale des Läufers.", "Prüfe bei jedem Zug, ob dein Gegner etwas ungedeckt stehen lässt."],
    ["Leitermatt", "3k4/R7/8/1R6/8/8/8/6K1", "b5b8", "Finde das Matt in einem Zug mit deinen Türmen.", "Ein Turm hält die siebte Reihe. Der andere übernimmt die achte.", "Die Türme teilen sich die Arbeit. Einer gibt Schach, der andere versperrt den Rückweg."],
    ["Doppelangriff", "2r3k1/8/8/8/8/8/4Q3/1K6", "e2g4", "Gib Schach und greife gleichzeitig den Turm auf c8 an.", "Suche die Diagonale vom Turm zur g-Linie.", "Die Dame greift in zwei Richtungen an. Der König hat Vorrang."],
    ["Schäfermatt", "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", "h5f7", "Finde das Matt in einem Zug.", "Läufer und Dame schauen beide auf den schwachen Punkt f7.", "Die Dame setzt matt und der Läufer auf c4 schützt sie."],
    ["Die Fesselung", "4k3/8/4n3/8/8/8/8/2R3K1", "c1e1", "Fessle den Springer so, dass er nicht mehr ziehen darf.", "Stell deinen Turm auf dieselbe Linie wie den schwarzen König.", "Wenn der Springer wegzieht, stünde sein König im Schach. Darum muss er bleiben."],
    ["Narrenmatt", "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2", "d8h4", "Weiß hat die Diagonale zum König geöffnet. Setze matt.", "Gib mit der Dame auf h4 Schach.", "In nur zwei Zügen kann Schwarz mattsetzen, wenn Weiß die Diagonale e1–h4 freigibt."],
    ["Der Abzug", "4k3/8/8/1q6/4B3/8/8/4R1K1", "e4c6", "Gib ein Abzugsschach und greife dabei die Dame mit deinem Läufer an.", "Räume die e-Linie und zieh den Läufer nach c6.", "Der Turm gibt Schach, während der Läufer die Dame bedroht."],
    ["Matt mit Beförderung", "7k/1P3ppp/8/8/8/8/8/6K1", "b7b8q", "Verwandle deinen Bauern und setze direkt matt.", "Eine Figur, die die ganze achte Reihe angreift, reicht.", "Sowohl die Dame als auch der Turm erobern die gesamte Reihe."],
    ["Schwarze Gabel", "6k1/8/8/8/4n3/8/8/3Q3K b - - 0 1", "e4f2 h1g1 f2d1", "Gewinne mit Schwarz die weiße Dame durch eine Gabel.", "Von f2 aus kann der Springer König und Dame ins Visier nehmen.", "Der Springer ist im Angriff oft stärker, als sein Materialwert vermuten lässt."],
    ["Arabisches Matt", "7k/8/5N2/8/8/8/8/6RK", "g1g8", "Setze mit Turm und Springer in einem Zug matt.", "Der Springer sichert g8 und kontrolliert h7.", "Der Springer schützt den Turm. Zusammen sperren sie den König in der Ecke ein."],
    ["Läuferspieß", "6q1/8/4k3/8/8/8/8/1B1K4", "b1a2 e6f6 a2g8", "Stelle den Läufer auf die Diagonale von König und Dame. Gewinne die Dame.", "Von a2 aus zeigt der Läufer bis nach g8.", "Das Schach erzwingt eine Antwort. Danach ist die Diagonale frei."],
    ["Zwei Türme", "6k1/5ppp/8/8/8/8/3R4/2rR2K1", "d2d8", "Setze sofort matt, bevor dein Gegner angreifen kann.", "Der vordere Turm kann auf die Grundreihe springen.", "Die Drohung gegen deinen hinteren Turm spielt keine Rolle, wenn du sofort mattsetzt."],
    ["Ablenkung", "r5k1/5ppp/8/8/8/8/3Q1PPP/3R2K1", "d2d8 a8d8 d1d8", "Opfere deine Dame auf d8 und setze im zweiten Zug matt.", "Zwinge den Turm auf die d-Linie, wo du ihn schlagen kannst.", "Mit dem Damenopfer kommt der Turm ins Spiel."],
    ["Turmgabel", "8/1k4q1/8/8/8/8/8/2KR4", "d1d7 b7c6 d7g7", "Gib auf der siebten Reihe Schach. Schnapp dir dann die Dame.", "Stell den Turm zwischen die beiden Ziele.", "Ein Turm kann auf einer einzigen Reihe zwei Ziele gleichzeitig angreifen."],
    ["Die offene Linie", "2k5/1ppp4/8/8/8/8/6Q1/6K1", "g2g8", "Finde das Matt mit der Dame in einem Zug.", "Über die g-Linie erreichst du die Grundreihe.", "Die Dame wechselt im selben Zug von der g-Linie auf die Grundreihe."],
    ["Rettendes Schach", "8/8/8/1q2k3/8/8/8/1R2K3", "b1b5", "Gewinne die Dame und gib dabei Schach.", "Der Turm kann die Dame auf derselben Linie schlagen.", "Du gewinnst Material mit Tempo. Der Gegner muss erst auf das Schach reagieren."],
    ["Das Finale", "1r4k1/5ppp/8/8/8/8/4RPPP/4R1K1", "e2e8 b8e8 e1e8", "Setze mit beiden Türmen in zwei Zügen matt. Starte mit dem vorderen Turm.", "Opfere den Turm auf e8 und schlage danach mit dem anderen Turm zu.", "Der zweite Turm vollendet die Kombination."]
  ];

  // icons.json
  var icons_default = { flame: '\n  <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />\n', zap: '\n  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />\n', "chevron-down": '\n  <path d="m6 9 6 6 6-6" />\n', x: '\n  <path d="M18 6 6 18" />\n  <path d="m6 6 12 12" />\n', "arrow-right": '\n  <path d="M5 12h14" />\n  <path d="m12 5 7 7-7 7" />\n', bot: '\n  <path d="M12 8V4H8" />\n  <rect width="16" height="12" x="4" y="8" rx="2" />\n  <path d="M2 14h2" />\n  <path d="M20 14h2" />\n  <path d="M15 13v2" />\n  <path d="M9 13v2" />\n', check: '\n  <path d="M20 6 9 17l-5-5" />\n', play: '\n  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />\n', "chevron-right": '\n  <path d="m9 18 6-6-6-6" />\n', swords: '\n  <path d="m13 19 6-6" />\n  <path d="M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5" />\n  <path d="m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586" />\n  <path d="m16 16 4 4" />\n  <path d="m19 21 2-2" />\n  <path d="m5 14 4 4" />\n  <path d="m5 21-2-2" />\n  <path d="M7.5 16.5 4 20" />\n', download: '\n  <path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n', "refresh-cw": '\n  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />\n  <path d="M8 16H3v5" />\n', "rotate-ccw": '\n  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n', lightbulb: '\n  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />\n  <path d="M9 18h6" />\n  <path d="M10 22h4" />\n', flag: '\n  <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" />\n', list: '\n  <path d="M3 5h.01" />\n  <path d="M3 12h.01" />\n  <path d="M3 19h.01" />\n  <path d="M8 5h13" />\n  <path d="M8 12h13" />\n  <path d="M8 19h13" />\n', "repeat-2": '\n  <path d="m2 9 3-3 3 3" />\n  <path d="M13 18H7a2 2 0 0 1-2-2V6" />\n  <path d="m22 15-3 3-3-3" />\n  <path d="M11 6h6a2 2 0 0 1 2 2v10" />\n', "gamepad-2": '\n  <line x1="6" x2="10" y1="11" y2="11" />\n  <line x1="8" x2="8" y1="9" y2="13" />\n  <line x1="15" x2="15.01" y1="12" y2="12" />\n  <line x1="18" x2="18.01" y1="10" y2="10" />\n  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5" />\n', "graduation-cap": '\n  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />\n  <path d="M22 10v6" />\n  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />\n', puzzle: '\n  <path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" />\n', "chart-no-axes-column-increasing": '\n  <path d="M5 21v-6" />\n  <path d="M12 21V9" />\n  <path d="M19 21V3" />\n', "volume-2": '\n  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />\n  <path d="M16 9a5 5 0 0 1 0 6" />\n  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />\n', "volume-x": '\n  <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" />\n  <path d="m16.5 14.5 5-5" />\n  <path d="m16.5 9.5 5 5" />\n', "chevron-left": '\n  <path d="m15 18-6-6 6-6" />\n', trophy: '\n  <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />\n  <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />\n  <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />\n  <path d="M4 22h16" />\n  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />\n  <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />\n', lock: '\n  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />\n  <path d="M7 11V7a5 5 0 0 1 10 0v4" />\n', star: '\n  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />\n', crown: '\n  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />\n  <path d="M5 21h14" />\n', target: '\n  <circle cx="12" cy="12" r="10" />\n  <circle cx="12" cy="12" r="6" />\n  <circle cx="12" cy="12" r="2" />\n', award: '\n  <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />\n  <circle cx="12" cy="8" r="6" />\n', medal: '\n  <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" />\n  <path d="M11 12 5.12 2.2" />\n  <path d="m13 12 5.88-9.8" />\n  <path d="M8 7h8" />\n  <circle cx="12" cy="17" r="5" />\n  <path d="M12 18v-2h-.5" />\n', "rotate-cw": '\n  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />\n  <path d="M21 3v5h-5" />\n', maximize: '\n  <path d="M8 3H5a2 2 0 0 0-2 2v3" />\n  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />\n  <path d="M3 16v3a2 2 0 0 0 2 2h3" />\n  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />\n', minimize: '\n  <path d="M8 3v3a2 2 0 0 1-2 2H3" />\n  <path d="M21 8h-3a2 2 0 0 1-2-2V3" />\n  <path d="M3 16h3a2 2 0 0 1 2 2v3" />\n  <path d="M16 21v-3a2 2 0 0 1 2-2h3" />\n', "settings-2": '\n  <path d="M14 17H5" />\n  <path d="M19 7h-9" />\n  <circle cx="17" cy="17" r="3" />\n  <circle cx="7" cy="7" r="3" />\n', "flip-vertical-2": '\n  <path d="M12 14v2" />\n  <path d="M12 20v2" />\n  <path d="M12 2v2" />\n  <path d="M12 8v2" />\n  <path d="M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z" />\n  <path d="M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" />\n', "book-open": '\n  <path d="M12 5v16" />\n  <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />\n', sparkles: '\n  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />\n  <path d="M20 2v4" />\n  <path d="M22 4h-4" />\n  <circle cx="4" cy="20" r="2" />\n', "brain-circuit": '\n  <path d="M12 13h4" />\n  <path d="M12 18h6a2 2 0 0 1 2 2v1" />\n  <path d="M12 8h8" />\n  <path d="M12 9a4.17 4.17 0 0 1-3 4" />\n  <path d="M16 8V5a2 2 0 0 1 2-2" />\n  <path d="M6 18a4 4 0 0 1-2-7.465" />\n  <path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />\n  <path d="M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518" />\n  <circle cx="16" cy="13" r=".5" fill="currentColor" />\n  <circle cx="18" cy="3" r=".5" fill="currentColor" />\n  <circle cx="20" cy="21" r=".5" fill="currentColor" />\n  <circle cx="20" cy="8" r=".5" fill="currentColor" />\n', "arrow-left": '\n  <path d="m12 19-7-7 7-7" />\n  <path d="M19 12H5" />\n', "circle-check": '\n  <circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n', "check-check": '\n  <path d="M18 6 7 17l-5-5" />\n  <path d="m22 10-7.5 7.5L13 16" />\n', "share-2": '\n  <circle cx="18" cy="5" r="3" />\n  <circle cx="6" cy="12" r="3" />\n  <circle cx="18" cy="19" r="3" />\n  <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />\n  <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />\n', user: '\n  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />\n  <circle cx="12" cy="7" r="4" />\n', "calendar-days": '\n  <path d="M8 2v3" />\n  <path d="M16 2v3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M8 13h.01" />\n  <path d="M12 13h.01" />\n  <path d="M16 13h.01" />\n  <path d="M8 17h.01" />\n  <path d="M12 17h.01" />\n  <path d="M16 17h.01" />\n', history: '\n  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />\n  <path d="M3 3v5h5" />\n  <path d="M12 7v5l4 2" />\n', "move-right": '\n  <path d="m18 8 4 4-4 4" />\n  <path d="M2 12h20" />\n', "grid-2x2": '\n  <path d="M12 3v18" />\n  <path d="M3 12h18" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n', menu: '\n  <path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n', "mouse-pointer-click": '\n  <path d="M14 4.1 12 6" />\n  <path d="m5.1 8-2.9-.8" />\n  <path d="m6 12-1.9 2" />\n  <path d="M7.2 2.2 8 5.1" />\n  <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />\n', "circle-help": '\n  <circle cx="12" cy="12" r="10" />\n  <path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" />\n  <path d="M12 17h.01" />\n', blocks: '\n  <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />\n  <rect x="14" y="2" width="8" height="8" rx="1" />\n', shield: '\n  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />\n', "check-circle-2": '\n  <circle cx="12" cy="12" r="10" />\n  <path d="m16 9-5.5 5.5L8 12" />\n' };

  // app.js
  var $ = (s) => document.querySelector(s);
  var main = $("main");
  var dialog = $("dialog");
  var icon = (n, w = 21) => `<svg class="icon ${n}" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons_default[n]}</svg>`;
  var ib = (n, a, t) => `<button class="ib" data-a="${a}" title="${t}" aria-label="${t}">${icon(n, 19)}</button>`;
  var btn = (a, t, cl = "primary") => `<button class="${cl}" data-a="${a}">${t}</button>`;
  var asset = (n) => "assets/" + n + ".svg";
  var img = (n) => `<img draggable="false" alt="" src="${asset(n)}">`;
  var avatar = (i, cl = "") => `<span class="avatar ${cl}" style="--av:${bots[i]?.[5] || "#504b88"}">${img(bots[i]?.[1] || "user")}</span>`;
  var day = () => {
    let d = /* @__PURE__ */ new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
  };
  var dailyId = () => day() % puzzles.length;
  var storage = "mattly-v1";
  var data = { xp: 0, days: [], learn: [], puzzle: [], games: 0, wins: 0, beaten: [], daily: [], sound: true, bot: 0, color: "w", match: null };
  try {
    Object.assign(data, JSON.parse(localStorage.getItem(storage)));
  } catch {
  }
  var save = () => {
    try {
      localStorage.setItem(storage, JSON.stringify(data));
    } catch {
      notify("Speichern im Browser nicht möglich.");
    }
  };
  function streak() {
    let d = day(), n = 0;
    if (!data.days.includes(d)) d--;
    while (data.days.includes(d--)) n++;
    return n;
  }
  var level = () => 1 + Math.floor(data.xp / 100);
  var timer;
  function notify(msg) {
    $("#toast").textContent = msg;
    $("#toast").className = "show";
    clearTimeout(timer);
    timer = setTimeout(() => $("#toast").className = "", 2650);
  }
  var ctx;
  function sound(type = "move") {
    if (!data.sound || !window.AudioContext) return;
    try {
      ctx ?? (ctx = new AudioContext());
      if (ctx.state === "suspended") ctx.resume();
      const notes = { move: [390], capture: [260, 195], win: [520, 659, 784], fail: [195, 168] };
      notes[type].forEach((freq, i) => {
        let o = ctx.createOscillator(), v = ctx.createGain(), t = ctx.currentTime + i * (type === "capture" ? 0.035 : 0.105);
        o.connect(v);
        v.connect(ctx.destination);
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, t);
        if (type === "move" || type === "capture") o.frequency.exponentialRampToValueAtTime(90, t + 0.08);
        v.gain.setValueAtTime(1e-4, t);
        v.gain.exponentialRampToValueAtTime(0.22, t + 5e-3);
        v.gain.exponentialRampToValueAtTime(1e-4, t + (type === "win" ? 0.32 : 0.12));
        o.start(t);
        o.stop(t + 0.34);
      });
    } catch {
    }
  }
  function award(amount) {
    data.xp += amount;
    if (!data.days.includes(day())) data.days.push(day());
    save();
    header();
  }
  var pages = [["play", "gamepad-2", "Spielen"], ["learn", "graduation-cap", "Lernen"], ["puzzle", "puzzle", "Taktik"], ["stats", "chart-no-axes-column-increasing", "Fortschritt"]];
  var page = "play";
  var game = new Chess();
  var mode = "setup";
  var human = "w";
  var flip = false;
  var focus = false;
  var sel = "";
  var last = null;
  var worker;
  var task = null;
  var thinking = false;
  var hint = null;
  var end = "";
  var wrong = "";
  var index = 0;
  var daily = false;
  var done = false;
  var gain = 0;
  var steps = [];
  var item;
  var tip = 0;
  var history = [];
  var drag = null;
  var col = (c) => c === "w" ? "Weiß" : "Schwarz";
  var pname = { k: "König", q: "Dame", r: "Turm", b: "Läufer", n: "Springer", p: "Bauer" };
  var file2 = "abcdefgh";
  var guided = () => page === "learn" || page === "puzzle";
  var myTurn = () => !thinking && !end && !done && game.turn() === human;
  var collection = () => page === "learn" ? lessons : puzzles;
  function header() {
    $("header").innerHTML = `<div class="topbar"><button class="logo" data-a="play">${img("logo")}Mattly</button><nav>${pages.map(([id, n, t]) => btn(id, icon(n, 21) + t, page === id ? "active" : "")).join("")}</nav>
 <div class="account"><button data-a="stats" title="Aktive Tage in Folge" class="fire">${icon("flame", 21)}${streak()}</button>
 <button data-a="stats" class="xp" title="Erfahrungspunkte">${icon("zap", 19)}${data.xp} XP</button>
 <button class="profile" data-a="profile" aria-label="Dein Profil">${avatar(-1)}${icon("chevron-down", 16)}</button></div></div>`;
  }
  function modal(title, html) {
    dialog.innerHTML = `<div class="modalTitle"><h2>${title}</h2>${ib("x", "close", "Schließen")}</div>` + html;
    if (!dialog.open) dialog.showModal();
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) {
      const b = dialog.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
    }
  };
  function profile() {
    modal("Dein Profil", `<div class="person">${avatar(-1)}<div><h2>Du · Level ${level()}</h2><p>${data.xp} XP gesammelt</p></div></div>
 ${bar(data.xp % 100, 100)}<p>Noch ${100 - data.xp % 100} XP bis Level ${level() + 1}.</p>
 <p>Deine Partien und Fortschritte bleiben in diesem Browser gespeichert.</p>${btn("stats", "Fortschritt ansehen " + icon("arrow-right"))}`);
  }
  function bar(n, total) {
    return `<div class="bar"><span style="width:${n / total * 100}%"></span></div>`;
  }
  function setup() {
    let [name, art, elo, skill, quote] = bots[data.bot];
    return `<section class="panel setup">
 <h1>${icon("bot", 28)}Gegen Bots</h1>
 <div class="hero"><div><h2>${name}</h2><div class="rating"><i>${[0, 1, 2, 3, 4].map((i) => '<b class="' + (i <= data.bot ? "lit" : "") + '"></b>').join("")}</i>${elo} Elo <span>·</span> ${skill}</div><p>${quote}</p></div>${img(art)}</div>
 <div><h3>Gegner wählen</h3><div class="bots">${bots.map(([n], i) => btn("bot-" + i, avatar(i) + (data.bot === i ? "<em>" + icon("check", 12) + "</em>" : "") + n, data.bot === i ? "selected" : "")).join("")}</div></div>
 <div><h3>Deine Farbe</h3><div class="colors">${[["w", "Weiß"], ["r", "Zufall"], ["b", "Schwarz"]].map(([c, t]) => btn("color-" + c, `<span class="king ${c}">${img(c === "b" ? "bk" : "wk")}${c === "r" ? img("bk") : ""}</span>` + t, data.color === c ? "selected" : "")).join("")}</div></div>
 ${btn("start", icon("play", 20) + "Partie starten")}</section>${dailyCard()}`;
  }
  function dailyCard() {
    const got = data.daily.includes(day());
    return btn("daily", `<span class="dailyIcon">${icon(got ? "circle-check" : "puzzle", 27)}</span><div><h3>Tagesaufgabe</h3><span>${got ? "Heute gelöst" : "Taktik trainieren"}</span></div><b>${got ? icon("check", 17) : icon("zap", 15) + "25 XP"}</b>${icon("chevron-right", 20)}`, "daily panel");
  }
  function matchPanel() {
    const [name, art] = bots[data.bot];
    const text = end || (thinking ? name + " denkt nach …" : game.isCheck() ? "Schach! Schütze deinen König." : "Du bist am Zug.");
    return `<section class="panel match"><h1>${icon("swords", 26)}Deine Partie</h1>
 <div class="speech">${avatar(data.bot)}<div><h3>${name}</h3><span role="status">${text}</span></div></div>
 <h3 class="spread">Zugliste ${history.length ? ib("download", "pgn", "Partie als PGN speichern") : ""}</h3>
 <div class="moves">${history.length ? history.map((m, i) => (i % 2 ? "" : "<span>" + Math.ceil((i + 1) / 2) + ".</span>") + "<b>" + deSAN(m.san) + "</b>").join("") : "<p>Noch keine Züge</p>"}</div>
 ${end ? btn("restart", icon("refresh-cw", 18) + "Neue Partie") : `<div class="pair">${btn("undo", icon("rotate-ccw", 17) + "Zurück", "secondary")}${btn("hint", icon("lightbulb", 18) + "Tipp", "secondary")}</div>${btn("resign", icon("flag", 17) + "Aufgeben", "plain")}`}
 </section>${dailyCard()}`;
  }
  var deSAN = (s) => s.replace(/[KQRBN]/g, (p) => ({ K: "K", Q: "D", R: "T", B: "L", N: "S" })[p]);
  function exercise() {
    const learned = page === "learn";
    const label = daily ? "Tagesaufgabe" : (learned ? "Lektion " : "Aufgabe ") + (index + 1) + " / " + collection().length;
    return `<section class="panel exercise"><div class="spread"><h3>${icon(learned ? "graduation-cap" : "puzzle")}${label}</h3>${ib("list", "list", "Alle anzeigen")}</div>
 ${daily ? "" : bar(index + 1, collection().length)}
 <h1>${item[0]}</h1>
 <p>${item[3]}</p>
 <div class="coach ${done ? "done" : wrong ? "wrong" : ""}">${avatar(0)}<div role="status"><h3>${done ? "Stark! " + (gain ? "+" + gain + " XP" : "") : wrong ? "Versuch’s nochmal" : tip ? "Fietes Tipp" : thinking ? "Richtiger Zug!" : history.length ? "Jetzt der nächste Zug" : col(human) + " am Zug"}</h3>
 ${done ? item[5] : wrong || (tip === 1 ? item[4] : tip === 2 ? "Folge dem Pfeil auf dem Brett." : thinking ? "Ich antworte gleich." : learned ? "Probier es direkt auf dem Brett." : "Finde den besten Zug.")}</div></div>
 ${done ? btn("next", daily ? "Weiter zur Taktik " + icon("arrow-right") : index === collection().length - 1 ? "Zur Übersicht" : (learned ? "Nächste Lektion " : "Nächste Aufgabe ") + icon("arrow-right")) : btn("hint", icon("lightbulb") + (tip ? "Zug zeigen" : "Tipp anzeigen"), "secondary")}
 <div class="pair">${btn("retry", icon("rotate-ccw", 17) + "Neustart", "plain")}${btn("list", icon("list", 18) + "Übersicht", "plain")}</div></section>`;
  }
  function rail(top) {
    const user = top === (flip !== (human === "b")), i = user ? -1 : guided() ? 0 : data.bot;
    const player = user ? "Du" : guided() ? "Fiete" : bots[i][0], info = user ? "Level " + level() : guided() ? "Coach" : bots[i][2] + " Elo";
    const turn = !end && !done && user === (game.turn() === human);
    let captured = history.filter((m) => m.captured && m.color === (user ? human : human === "w" ? "b" : "w")).map((m) => img((m.color === "w" ? "b" : "w") + m.captured)).join("");
    return `<div class="rail">${avatar(i)}<strong>${player}</strong><span class="meta">${info}</span><div class="captured">${captured}</div>
 ${top ? `<div class="tools">${ib(data.sound ? "volume-2" : "volume-x", "sound", "Ton " + (data.sound ? "ausschalten" : "einschalten"))}${ib("repeat-2", "flip", "Brett drehen")}${ib(focus ? "minimize" : "maximize", "focus", focus ? "Ansicht verkleinern" : "Brett vergrößern")}</div>` : turn ? '<span class="turn"><i></i>' + (user ? "Du bist am Zug" : "Am Zug") + "</span>" : end ? '<span class="meta">Partie beendet</span>' : done ? '<span class="turn">Gelöst!</span>' : thinking ? '<span class="meta">Denkt nach …</span>' : ""}</div>`;
  }
  function draw() {
    header();
    main.className = focus ? "focus" : "";
    if (page === "stats") {
      stats();
      return;
    }
    main.innerHTML = `<div class="arena"><div class="boardCol">${rail(true)}<div id="board" aria-label="Schachbrett"></div>${rail(false)}</div><aside>${guided() ? exercise() : mode === "setup" ? setup() : matchPanel()}</aside></div>`;
    board();
    const list = $(".moves");
    if (list) list.scrollTop = list.scrollHeight;
  }
  var coords = (pos) => {
    let x = file2.indexOf(pos[0]), y = 8 - Number(pos[1]);
    return flip ? [7 - x, 7 - y] : [x, y];
  };
  function board() {
    const legal = sel ? game.moves({ square: sel, verbose: true }).map((m) => m.to) : [];
    let html = "", check = game.isCheck();
    for (let j = 0; j < 64; j++) {
      const i = flip ? 63 - j : j, a = i % 8, b = i >> 3, sq2 = file2[a] + (8 - b), p = game.get(sq2), active = legal.includes(sq2);
      const cls = ["sq", (a + b) % 2 ? "dark" : "light", sel === sq2 ? "picked" : "", last && [last.from, last.to].includes(sq2) ? "last" : "", check && p?.type === "k" && p.color === game.turn() ? "check" : "", active ? p ? "take" : "dot" : "", p && p.color === human && myTurn() ? "movable" : ""].join(" ");
      html += `<button data-sq="${sq2}" class="${cls}" aria-label="${sq2}${p ? ", " + col(p.color) + " " + pname[p.type] : ""}">${j % 8 ? "" : '<span class="rank">' + sq2[1] + "</span>"}${j < 56 ? "" : '<span class="file">' + sq2[0] + "</span>"}${p ? img(p.color + p.type) : ""}</button>`;
    }
    if (hint) {
      const [a, b] = coords(hint.from), [x, y] = coords(hint.to);
      html += `<svg class="arrow" viewBox="0 0 8 8"><defs><marker id="head" markerWidth="3" markerHeight="3" refX="2" refY="1.5" orient="auto"><path fill="#ffb516" d="M0 0L3 1.5L0 3Z"/></marker></defs><path d="M${a + 0.5} ${b + 0.5}L${x + 0.5} ${y + 0.5}" stroke="#ffb516" stroke-width=".21" marker-end="url(#head)"/></svg>`;
    }
    $("#board").innerHTML = html;
  }
  function stats() {
    const counts = [["graduation-cap", "Lektionen", data.learn.length + " / " + lessons.length, "learn"], ["puzzle", "Taktikaufgaben", data.puzzle.length + " / " + puzzles.length, "puzzle"], ["swords", "Partien", data.games, "play"], ["trophy", "Siege", data.wins, "play"]];
    main.innerHTML = `<section class="stats"><h1>Dein Fortschritt</h1>
 <div class="panel summary"><div class="person">${avatar(-1)}<div><h2>Level ${level()}</h2><span>${data.xp} XP insgesamt</span></div><strong>${icon("flame")} ${streak()} ${streak() === 1 ? "Tag" : "Tage"} in Folge</strong></div>${bar(data.xp % 100, 100)}<p>Noch ${100 - data.xp % 100} XP bis zum nächsten Level</p></div>
 <div class="metrics">${counts.map(([n, t, v, a]) => btn(a, icon(n, 25) + "<b>" + v + "</b>" + t, "panel")).join("")}</div>
 <section class="panel badges"><h2>Auszeichnungen</h2><div>${[["star", "Erster Schritt", "Eine Lektion abschließen", data.learn.length], ["brain-circuit", "Taktikprofi", "10 Aufgaben lösen", data.puzzle.length >= 10], ["award", "Erster Sieg", "Einen Bot besiegen", data.wins], ["crown", "Champion", "Alle fünf Bots besiegen", data.beaten.length === 5]].map(([n, t, d, y]) => `<div class="${y ? "earned" : ""}"><span>${icon(n, 28)}</span><div><h3>${t}</h3>${d}</div>${icon(y ? "circle-check" : "lock", 17)}</div>`).join("")}</div></section>${dailyCard()}</section>`;
  }
  function cancel() {
    worker?.terminate();
    worker = null;
    clearTimeout(task);
    thinking = false;
    sel = "";
    hint = null;
    wrong = "";
    tip = 0;
    drag = null;
  }
  function reset() {
    cancel();
    last = null;
    history = [];
    end = "";
    done = false;
    gain = 0;
    daily = false;
    focus = false;
    game = new Chess();
  }
  function restore() {
    reset();
    page = "play";
    mode = "setup";
    human = data.color === "b" ? "b" : "w";
    if (data.match) {
      try {
        human = data.match.human;
        for (let move of data.match.moves) {
          last = game.move(move);
          history.push(last);
        }
        mode = "match";
      } catch {
        data.match = null;
        reset();
      }
    }
    flip = human === "b";
    if (mode === "match" && game.turn() !== human) botMove();
    else draw();
  }
  function persist() {
    data.match = { human, moves: history.map((m) => m.lan) };
    save();
  }
  function start() {
    window.scrollTo(0, 0);
    mode = "match";
    if (data.color === "r") human = Math.random() < 0.5 ? "b" : "w";
    flip = human === "b";
    persist();
    if (human !== game.turn()) botMove();
    else draw();
  }
  function training(n, isDay = false) {
    window.scrollTo(0, 0);
    reset();
    daily = isDay;
    index = n;
    item = collection()[n];
    steps = item[2].split(" ");
    const fen = item[1];
    game = fen === "start" ? new Chess() : new Chess(fen.includes(" ") ? fen : fen + " w - - 0 1");
    human = game.turn();
    flip = human === "b";
    draw();
  }
  function navigate(id) {
    dialog.close();
    if (id === page && guided()) {
      showList();
      return;
    }
    if (id === page && page === "play" && mode === "match") return;
    page = id;
    if (id === "play") restore();
    else if (guided()) training(Math.max(0, collection().findIndex((_, i) => !data[id].includes(i))));
    else {
      reset();
      draw();
    }
    window.scrollTo(0, 0);
  }
  function showList() {
    const items = collection(), n = data[page].length;
    modal(page === "learn" ? "Lektionen" : "Taktikaufgaben", `<p>${n} von ${items.length} geschafft</p>${bar(n, items.length)}<div class="catalog">${items.map(([t], i) => btn("task-" + i, `<b>${i + 1}</b>${t}` + icon(data[page].includes(i) ? "circle-check" : "chevron-right", 18), i === index ? "current" : "")).join("")}</div>`);
  }
  function finish(resign = false) {
    let win = false, drawn = false;
    if (resign) end = "Du hast aufgegeben.";
    else if (game.isCheckmate()) {
      win = game.turn() !== human;
      end = win ? "Schachmatt! Du gewinnst." : "Schachmatt! " + bots[data.bot][0] + " gewinnt.";
    } else {
      drawn = true;
      end = "Remis durch " + (game.isStalemate() ? "Patt" : game.isInsufficientMaterial() ? "zu wenig Material" : game.isThreefoldRepetition() ? "Zugwiederholung" : "die 50-Züge-Regel") + ".";
    }
    cancel();
    focus = false;
    data.match = null;
    data.games++;
    if (win) {
      data.wins++;
      if (!data.beaten.includes(data.bot)) data.beaten.push(data.bot);
      gain = 30 + 10 * data.bot;
      sound("win");
    } else gain = drawn ? 15 : resign ? 0 : 5;
    if (gain) award(gain);
    else save();
    draw();
    modal(win ? "Gewonnen!" : drawn ? "Remis" : "Partie beendet", `<p>${end} ${gain ? "+" + gain + " XP" : ""}</p>${btn("restart", "Neue Partie")}${btn("close", "Brett ansehen", "plain")}`);
  }
  function perform(m) {
    const moved = game.move(m);
    last = moved;
    history.push(moved);
    sel = "";
    hint = null;
    tip = 0;
    wrong = "";
    sound(moved.captured ? "capture" : "move");
    const from = $('[data-sq="' + moved.from + '"] img');
    const animate = from && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const [x, y] = coords(moved.from), [a, b] = coords(moved.to);
    if (guided()) {
      if (history.length === steps.length || game.isCheckmate()) {
        done = true;
        focus = false;
        const completed = data[page];
        if (!completed.includes(index)) {
          completed.push(index);
          gain = page === "learn" ? 15 : 20;
        }
        if (daily && !data.daily.includes(day())) {
          data.daily.push(day());
          gain = 25;
        }
        award(gain);
        sound("win");
        draw();
      } else if (game.turn() !== human) {
        thinking = true;
        draw();
        task = setTimeout(() => {
          thinking = false;
          perform(steps[history.length]);
        }, 550);
      } else draw();
    } else if (game.isGameOver()) finish();
    else {
      persist();
      if (game.turn() !== human) botMove();
      else draw();
    }
    if (animate) $('[data-sq="' + moved.to + '"] img')?.animate([{ transform: "translate(" + (x - a) * 100 + "%," + (y - b) * 100 + "%)", position: "relative", zIndex: 4 }, { transform: "translate(0,0)", position: "relative", zIndex: 4 }], { duration: 170, easing: "ease-out" });
  }
  function calculate(level2, cb) {
    const fen = game.fen(), start2 = performance.now();
    let sent = false;
    function deliver(move) {
      if (sent) return;
      sent = true;
      worker?.terminate();
      worker = null;
      task = setTimeout(() => {
        if (game.fen() === fen) cb(move);
      }, Math.max(0, 480 - (performance.now() - start2)));
    }
    function fallback() {
      deliver(think(fen, level2));
    }
    try {
      if (location.protocol === "file:") {
        task = setTimeout(fallback, 70);
        return;
      }
      worker = new Worker("worker.js");
      worker.onmessage = (e) => deliver(e.data);
      worker.onerror = (e) => {
        e.preventDefault();
        fallback();
      };
      worker.postMessage({ fen, level: level2 });
    } catch {
      fallback();
    }
  }
  function botMove() {
    thinking = true;
    draw();
    calculate(data.bot, (m) => {
      thinking = false;
      perform(m);
    });
  }
  function undo() {
    if (!history.some((m) => m.color === human)) {
      notify("Mach zuerst deinen Zug.");
      return;
    }
    cancel();
    do {
      game.undo();
      history.pop();
    } while (game.turn() !== human && history.length);
    last = history.at(-1);
    persist();
    draw();
  }
  function help() {
    if (!myTurn()) return;
    if (guided()) {
      wrong = "";
      tip = Math.min(2, tip + 1);
      if (history.length) tip = 2;
      if (tip === 2) {
        let m = steps[history.length];
        hint = { from: m.slice(0, 2), to: m.slice(2, 4) };
      }
      draw();
    } else {
      if (worker) return;
      notify("Fiete sucht einen Zug …");
      calculate(3, (m) => {
        hint = m;
        board();
        notify("Vorschlag: " + m.from + " → " + m.to);
      });
    }
  }
  function tryMove(m) {
    if (!myTurn()) return;
    if (guided() && m.lan !== steps[history.length] && !(m.san.endsWith("#") && page === "puzzle" && item[3].includes("matt"))) {
      sel = "";
      wrong = "Der Zug ist legal, löst die Aufgabe aber noch nicht.";
      sound("fail");
      draw();
      return;
    }
    if (mode === "setup" && !guided()) mode = "match";
    if (worker) {
      worker.terminate();
      worker = null;
    }
    clearTimeout(task);
    perform(m.lan);
  }
  var promotions = [];
  function aim(sq2) {
    if (page === "play" && mode === "setup" && data.color === "r") {
      start();
      return;
    }
    if (!myTurn()) return;
    if (sel) {
      const found = game.moves({ square: sel, verbose: true }).filter((m) => m.to === sq2);
      if (found.length > 1) {
        promotions = found;
        modal("Umwandlung", `<div class="promote">${found.map((m, i) => btn("promote-" + i, img(human + m.promotion) + pname[m.promotion])).join("")}</div>`);
        return;
      }
      if (found.length) {
        tryMove(found[0]);
        return;
      }
    }
    sel = sq2 !== sel && game.get(sq2)?.color === human ? sq2 : "";
    board();
  }
  document.addEventListener("pointerdown", (e) => {
    const cell = e.target.closest("[data-sq]");
    if (!cell || e.button !== 0 || !e.isPrimary) return;
    e.preventDefault();
    const sq2 = cell.dataset.sq;
    if (!cell.classList.contains("movable") || page === "play" && mode === "setup" && data.color === "r") {
      aim(sq2);
      return;
    }
    const prev = sel;
    sel = sq2;
    board();
    drag = { x: e.clientX, y: e.clientY, sq: sq2, prev, id: e.pointerId };
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    if (!drag.el && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 5) {
      const im = $('[data-sq="' + drag.sq + '"] img');
      if (!im) {
        drag = null;
        return;
      }
      const el = im.cloneNode();
      el.className = "ghost";
      el.style.width = im.offsetWidth + "px";
      im.style.opacity = 0.18;
      drag.el = el;
      document.body.append(el);
    }
    if (drag.el) {
      drag.el.style.left = e.clientX + "px";
      drag.el.style.top = e.clientY + "px";
    }
  });
  function stopDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { sq: sq2, prev, el } = drag;
    drag = null;
    el?.remove();
    const target = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-sq]")?.dataset.sq;
    if (el && target && target !== sq2 && e.type !== "pointercancel") aim(target);
    else {
      sel = prev === sq2 && !el ? "" : sq2;
      board();
    }
  }
  document.addEventListener("pointerup", stopDrag);
  document.addEventListener("pointercancel", stopDrag);
  function pgn2() {
    const result = !end ? "*" : game.isDraw() ? "1/2-1/2" : (game.isCheckmate() ? game.turn() : human) === "w" ? "0-1" : "1-0";
    const bot = bots[data.bot][0];
    game.header("Event", "Mattly", "White", human === "w" ? "Du" : bot, "Black", human === "b" ? "Du" : bot, "Result", result);
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(new Blob([game.pgn()], { type: "application/x-chess-pgn" }));
    anchor.download = "Mattly-" + bot + ".pgn";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(anchor.href), 1500);
  }
  document.addEventListener("click", (e) => {
    if (e.detail === 0 && e.target.dataset.sq) {
      aim(e.target.dataset.sq);
      return;
    }
    const act = e.target.closest("[data-a]")?.dataset.a;
    if (!act) return;
    const [a, b] = act.split("-");
    if (pages.some((x) => x[0] === a)) return navigate(a);
    switch (a) {
      case "close":
        dialog.close();
        break;
      case "profile":
        profile();
        break;
      case "list":
        showList();
        break;
      case "bot":
        data.bot = +b;
        save();
        draw();
        break;
      case "color":
        data.color = b;
        human = b === "b" ? "b" : "w";
        sel = "";
        flip = b === "b";
        save();
        draw();
        break;
      case "start":
        start();
        break;
      case "undo":
        undo();
        break;
      case "resign":
        modal("Partie aufgeben?", `<p>Diese Partie zählt dann als Niederlage.</p>${btn("confirm", "Ja, aufgeben")}${btn("close", "Weiterspielen", "plain")}`);
        break;
      case "confirm":
        dialog.close();
        finish(true);
        break;
      case "restart":
        dialog.close();
        restore();
        break;
      case "pgn":
        pgn2();
        break;
      case "hint":
        help();
        break;
      case "flip":
        flip = !flip;
        draw();
        break;
      case "focus":
        focus = !focus;
        draw();
        window.scrollTo(0, 0);
        break;
      case "sound":
        data.sound = !data.sound;
        save();
        draw();
        if (data.sound) sound();
        break;
      case "daily":
        page = "puzzle";
        training(dailyId(), true);
        window.scrollTo(0, 0);
        break;
      case "task":
        dialog.close();
        training(+b);
        break;
      case "next":
        if (daily) training(Math.max(0, puzzles.findIndex((_, i) => !data.puzzle.includes(i))));
        else if (index === collection().length - 1) showList();
        else training(index + 1);
        break;
      case "retry":
        training(index, daily);
        break;
      case "promote":
        dialog.close();
        tryMove(promotions[+b]);
        break;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dialog.open) {
      sel = "";
      focus = false;
      draw();
    }
  });
  restore();
})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
